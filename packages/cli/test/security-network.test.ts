import { describe, it, before, after } from "node:test"
import assert from "node:assert/strict"
import * as http from "http"
import * as net from "net"
import { WebSocket } from "ws"
import { TelnetServer } from "../src/lib/telnet"
import { startApiServer } from "../src/lib/api-server"
import { attachWebSocketServer } from "../src/lib/ws-bbs-server"
import { DEFAULT_BIND_HOST, DEFAULT_WS_MAX_PAYLOAD, isLoopbackHost } from "../src/lib/security"

function waitForListening(server: http.Server | net.Server): Promise<{ port: number; host: string }> {
    return new Promise((resolve, reject) => {
        const done = () => {
            const addr = server.address()
            if (!addr || typeof addr === "string") {
                reject(new Error("unexpected address"))
                return
            }
            resolve({ port: addr.port, host: addr.address })
        }
        if (server.listening) done()
        else server.once("listening", done)
        server.once("error", reject)
    })
}

async function closeServer(server: http.Server | net.Server): Promise<void> {
    await new Promise<void>((resolve) => server.close(() => resolve()))
}

describe("network defaults and API auth", () => {
    it("defaults TelnetServer bind host to loopback", () => {
        const server = new TelnetServer({ port: 0, programPath: __filename })
        assert.equal(server.getServerInfo().host, DEFAULT_BIND_HOST)
        assert.equal(isLoopbackHost(server.getServerInfo().host), true)
    })

    it("binds HTTP API to loopback by default and keeps health public", async () => {
        const prevHost = process.env.IQ_API_HOST
        const prevToken = process.env.IQ_API_TOKEN
        delete process.env.IQ_API_HOST
        delete process.env.IQ_API_TOKEN

        const server = startApiServer({ port: 0, host: "127.0.0.1", apiToken: null })
        try {
            const { port, host } = await waitForListening(server)
            assert.ok(isLoopbackHost(host) || host === "::ffff:127.0.0.1" || host === "::1")

            const health = await fetch(`http://127.0.0.1:${port}/api/v1/health`)
            assert.equal(health.status, 200)
            const body = (await health.json()) as { ok: boolean }
            assert.equal(body.ok, true)
        } finally {
            await closeServer(server)
            if (prevHost === undefined) delete process.env.IQ_API_HOST
            else process.env.IQ_API_HOST = prevHost
            if (prevToken === undefined) delete process.env.IQ_API_TOKEN
            else process.env.IQ_API_TOKEN = prevToken
        }
    })

    it("rejects /api/v1/ai without a valid bearer token when a token is configured", async () => {
        const token = "test-secret-token"
        const server = startApiServer({ port: 0, host: "127.0.0.1", apiToken: token })
        try {
            const { port } = await waitForListening(server)

            const noAuth = await fetch(`http://127.0.0.1:${port}/api/v1/ai`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt: "hi" })
            })
            assert.equal(noAuth.status, 401)

            const badAuth = await fetch(`http://127.0.0.1:${port}/api/v1/ai`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer wrong-token"
                },
                body: JSON.stringify({ prompt: "hi" })
            })
            assert.equal(badAuth.status, 401)

            const goodAuth = await fetch(`http://127.0.0.1:${port}/api/v1/ai`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ prompt: "hi" })
            })
            // Auth passed: either Ollama responds or we get a downstream failure (not 401/403)
            assert.notEqual(goodAuth.status, 401)
            assert.notEqual(goodAuth.status, 403)
            assert.ok([200, 400, 502, 500].includes(goodAuth.status) || goodAuth.status >= 400)
        } finally {
            await closeServer(server)
        }
    })

    it("disables /api/v1/ai on non-loopback when no token is configured", async () => {
        const server = startApiServer({ port: 0, host: "127.0.0.1", apiToken: null })
        // Force the disable path by constructing a server that thinks it is non-loopback:
        // start a dedicated instance with host option that resolveBindHost would treat as public,
        // but still listen on loopback via binding trick — instead exercise logic with host "0.0.0.0".
        await closeServer(server)

        const exposed = startApiServer({ port: 0, host: "0.0.0.0", apiToken: null })
        try {
            const { port } = await waitForListening(exposed)
            const res = await fetch(`http://127.0.0.1:${port}/api/v1/ai`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt: "hi" })
            })
            assert.equal(res.status, 403)

            const health = await fetch(`http://127.0.0.1:${port}/api/v1/health`)
            assert.equal(health.status, 200)
        } finally {
            await closeServer(exposed)
        }
    })
})

describe("WebSocket hardening", () => {
    let httpServer: http.Server
    let port: number
    const fakeTelnet = {
        handleWebSocketConnection() {
            /* no-op for protocol tests */
        }
    } as unknown as TelnetServer

    before(async () => {
        httpServer = http.createServer((_req, res) => {
            res.writeHead(200)
            res.end("ok")
        })
        httpServer.listen(0, "127.0.0.1")
        const addr = await waitForListening(httpServer)
        port = addr.port
        attachWebSocketServer(httpServer, fakeTelnet, {
            allowedOrigins: ["http://127.0.0.1", "http://localhost"],
            token: null,
            maxPayload: DEFAULT_WS_MAX_PAYLOAD
        })
    })

    after(async () => {
        await closeServer(httpServer)
    })

    it("rejects disallowed Origin on /ws upgrade", async () => {
        await new Promise<void>((resolve, reject) => {
            const ws = new WebSocket(`ws://127.0.0.1:${port}/ws`, {
                origin: "https://evil.example"
            })
            ws.once("open", () => {
                ws.close()
                reject(new Error("expected origin rejection"))
            })
            ws.once("unexpected-response", (_req, res) => {
                assert.equal(res.statusCode, 403)
                res.resume()
                resolve()
            })
            ws.once("error", (err) => {
                // Some ws versions surface the rejection as an error
                if ((err as Error).message?.includes("403")) resolve()
                else reject(err)
            })
        })
    })

    it("accepts allowed Origin on /ws", async () => {
        await new Promise<void>((resolve, reject) => {
            const ws = new WebSocket(`ws://127.0.0.1:${port}/ws`, {
                origin: "http://127.0.0.1:8383"
            })
            const timer = setTimeout(() => reject(new Error("timeout")), 5000)
            ws.once("open", () => {
                clearTimeout(timer)
                ws.close()
                resolve()
            })
            ws.once("error", (err) => {
                clearTimeout(timer)
                reject(err)
            })
        })
    })

    it("rejects oversized payloads", async () => {
        await new Promise<void>((resolve, reject) => {
            const ws = new WebSocket(`ws://127.0.0.1:${port}/ws`, {
                origin: "http://localhost"
            })
            let settled = false
            const finish = () => {
                if (settled) return
                settled = true
                clearTimeout(timer)
                try {
                    ws.terminate()
                } catch {
                    /* ignore */
                }
                resolve()
            }
            const timer = setTimeout(() => reject(new Error("timeout waiting for close")), 5000)
            ws.on("open", () => {
                // Send as a single frame larger than maxPayload; server should abort.
                const huge = Buffer.alloc(DEFAULT_WS_MAX_PAYLOAD + 1024, 0x41)
                try {
                    ws.send(huge)
                } catch {
                    finish()
                }
            })
            ws.on("close", finish)
            ws.on("error", finish)
        })
    })
})
