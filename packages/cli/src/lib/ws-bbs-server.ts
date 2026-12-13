/**
 * WebSocket BBS server attachment
 * @module lib/ws-bbs-server
 * @summary Attach WebSocket endpoint to HTTP server and run BBS sessions over WS
 */

/*
-$a. ------------------ .a$ ---------------------------- %$!, ----------------%
 `$¸   .%$$^¸$$aa.     .¸$`        .        .a$a$$.      `¸$%  $a$.        .
-.aaa$ $$$$'- $$$$$.- $aaa. -.a%$^"$$aa -- .$$$$$'- $$a. $aaa. `$,$ ----------%
;$$$$',a$a$  d$%$$$$$,'$$$$;$$$$$  $$$$$., $$%$$"  d$a$$ '$$$$; $$$   .a%$  $$a
:$$$$;$$$$%; Z$$$$$$$$;$$$$:$$$$$. $$$$^$,;$$&$$   Z$$$$,;$$$$.a$$$a..$$$   $$$
.$$$$ `$$$$.  $$$%$$$' $$$$.`$$$$  $$%$$$$ `$$$$.   $%$$$ $$$$""$$$" $$$$:  a$$
 `$$$a.$$%$   $$$$$$';a$$$`  `¸$$aa$$$$&$': `$$$$a. $$$$'a$$$`.$$'$  $$$$;  $$$
%-----.------ $$$$'--------------- $$%$$' -- `¸$$$$$%$¸' ---- $$¸$a. `"$&$$//$%$
dz      .   .:'¸'     .        .   $$$$'     .        .       `¸$$$$y.     `$$&
%--------- a`-----------.--------- $$¸' -----.------------.---------------- $$$
   .      !a    . .    .      .   .:'   .  .                  .        .:.a$$$¸
.      .  '$a,          .        a` .   'a          .   .             s` .  . .
      .    ¸$Aa         .       !a       a!      .    .         ..   %s      .s
   .         ¸¸'     . .        '$$Aa.aA$$'        . .               `!$%a.a%//$
==============================================================================
   t h e    i n i q u i t y    b u l l e t i n   b o a r d   s y s t e m
==============================================================================
*/

import * as http from "http"
import { URL } from "url"
import { WebSocketServer, type WebSocket, type RawData } from "ws"
import type { TelnetServer } from "./telnet"
import {
    DEFAULT_WS_MAX_PAYLOAD,
    isOriginAllowed,
    resolveWsAllowedOrigins,
    timingSafeEqualString
} from "./security"

const WS_PATH = "/ws"
const AUTH_TIMEOUT_MS = 10_000

export interface WsBbsServerOptions {
    /** Allowed Origin values (exact or host prefix). Defaults from IQ_WS_ORIGINS or local safe list. */
    allowedOrigins?: string[]
    /** Optional shared secret. Defaults to IQ_WS_TOKEN (falls back to IQ_API_TOKEN if unset). */
    token?: string | null
    /** Max inbound WebSocket frame size in bytes. */
    maxPayload?: number
}

function extractQueryToken(requestUrl: string | undefined): string | null {
    if (!requestUrl) return null
    try {
        const parsed = new URL(requestUrl, "http://localhost")
        return parsed.searchParams.get("token") || parsed.searchParams.get("access_token")
    } catch {
        return null
    }
}

function parseAuthMessage(data: RawData): string | null {
    let text: string
    if (typeof data === "string") {
        text = data
    } else if (Buffer.isBuffer(data)) {
        text = data.toString("utf8")
    } else if (Array.isArray(data)) {
        text = Buffer.concat(data).toString("utf8")
    } else {
        text = Buffer.from(data as ArrayBuffer).toString("utf8")
    }
    const trimmed = text.trim()
    if (!trimmed) return null
    try {
        const json = JSON.parse(trimmed) as { type?: string; token?: string; auth?: string }
        if (json && (json.type === "auth" || json.token || json.auth)) {
            const token = json.token || json.auth
            return typeof token === "string" ? token : null
        }
    } catch {
        // Plain token string as first message
        if (!trimmed.includes("{")) return trimmed
    }
    return null
}

function tokenMatches(presented: string | null, expected: string): boolean {
    return Boolean(presented && timingSafeEqualString(presented, expected))
}

/**
 * Attach a WebSocket server to the existing HTTP server.
 * When a client connects to path /ws, a BBS session is created via the TelnetServer.
 * Call after TelnetServer.start() so snack:push and server info are already registered.
 */
export function attachWebSocketServer(
    httpServer: http.Server,
    telnetServer: TelnetServer,
    options: WsBbsServerOptions = {}
): WebSocketServer {
    const allowedOrigins = options.allowedOrigins ?? resolveWsAllowedOrigins(process.env.IQ_WS_ORIGINS)
    const configuredToken =
        options.token !== undefined
            ? options.token
            : process.env.IQ_WS_TOKEN?.trim() || process.env.IQ_API_TOKEN?.trim() || null
    const maxPayload = options.maxPayload ?? DEFAULT_WS_MAX_PAYLOAD

    const wss = new WebSocketServer({ noServer: true, maxPayload })

    httpServer.on("upgrade", (request, socket, head) => {
        const pathname = request.url?.split("?")[0]
        if (pathname !== WS_PATH) {
            socket.destroy()
            return
        }

        const origin = request.headers.origin
        if (!isOriginAllowed(origin, allowedOrigins)) {
            console.warn(`[iniquity] WebSocket rejected: disallowed Origin ${origin ?? "(none)"}`)
            socket.write("HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n")
            socket.destroy()
            return
        }

        wss.handleUpgrade(request, socket, head, (ws) => {
            wss.emit("connection", ws, request)
        })
    })

    wss.on("connection", (ws: WebSocket, request: http.IncomingMessage) => {
        const remoteAddress = request.socket?.remoteAddress ?? "websocket"

        // maxPayload and protocol errors must not become uncaughtExceptions
        ws.on("error", (err) => {
            console.warn(`[iniquity] WebSocket error from ${remoteAddress}:`, err.message)
        })

        const startSession = () => {
            telnetServer.handleWebSocketConnection(ws, remoteAddress)
        }

        if (!configuredToken) {
            startSession()
            return
        }

        const queryToken = extractQueryToken(request.url)
        if (tokenMatches(queryToken, configuredToken)) {
            startSession()
            return
        }

        let settled = false
        const timer = setTimeout(() => {
            if (settled) return
            settled = true
            ws.close(1008, "Authentication required")
        }, AUTH_TIMEOUT_MS)

        const onMessage = (data: RawData) => {
            if (settled) return
            const presented = parseAuthMessage(data)
            if (tokenMatches(presented, configuredToken)) {
                settled = true
                clearTimeout(timer)
                ws.off("message", onMessage)
                startSession()
                return
            }
            settled = true
            clearTimeout(timer)
            ws.off("message", onMessage)
            ws.close(1008, "Invalid token")
        }

        ws.on("message", onMessage)
        ws.on("close", () => {
            settled = true
            clearTimeout(timer)
        })
    })

    console.log(`[iniquity] WebSocket BBS endpoint: ws://<host>:<api-port>${WS_PATH} (maxPayload=${maxPayload})`)
    return wss
}
