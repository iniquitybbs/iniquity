/**
 * Shared security helpers for network bind defaults and token checks.
 * @module lib/security
 */

import * as crypto from "crypto"

/** Default bind address: loopback only. */
export const DEFAULT_BIND_HOST = "127.0.0.1"

/** Sensible WebSocket max payload (64 KiB) for terminal I/O. */
export const DEFAULT_WS_MAX_PAYLOAD = 64 * 1024

/**
 * True when host is a loopback / localhost address.
 */
export function isLoopbackHost(host: string): boolean {
    const h = host.trim().toLowerCase()
    return h === "127.0.0.1" || h === "::1" || h === "localhost" || h === "0:0:0:0:0:0:0:1"
}

/**
 * Resolve a bind host from explicit option, env var, then default loopback.
 */
export function resolveBindHost(explicit?: string | null, envValue?: string | null): string {
    const fromExplicit = explicit?.trim()
    if (fromExplicit) return fromExplicit
    const fromEnv = envValue?.trim()
    if (fromEnv) return fromEnv
    return DEFAULT_BIND_HOST
}

/**
 * Log a clear warning when binding to a non-loopback address.
 */
export function warnIfNonLoopback(service: string, host: string, port: number): void {
    if (!isLoopbackHost(host)) {
        console.warn(
            `[iniquity] WARNING: ${service} is binding to ${host}:${port} (non-loopback). ` +
                `This exposes the service on the network. Prefer 127.0.0.1 unless you intend remote access.`
        )
    }
}

/**
 * Timing-safe comparison of two strings (UTF-8). Returns false if lengths differ.
 */
export function timingSafeEqualString(a: string, b: string): boolean {
    const bufA = Buffer.from(a, "utf8")
    const bufB = Buffer.from(b, "utf8")
    if (bufA.length !== bufB.length) {
        // Still perform a compare against itself to avoid leaking length via timing of early return alone
        // when callers always call this with a candidate of unknown length.
        crypto.timingSafeEqual(bufA, bufA)
        return false
    }
    return crypto.timingSafeEqual(bufA, bufB)
}

/**
 * Extract Bearer token from an Authorization header value.
 */
export function parseBearerToken(authorization: string | string[] | undefined): string | null {
    if (!authorization) return null
    const value = Array.isArray(authorization) ? authorization[0] : authorization
    const match = /^Bearer\s+(.+)$/i.exec(value.trim())
    return match ? match[1].trim() : null
}

/**
 * Parse a comma-separated origin allowlist.
 * Empty / unset yields safe local defaults.
 */
export function resolveWsAllowedOrigins(envValue?: string | null): string[] {
    const raw = envValue?.trim()
    if (raw) {
        return raw
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
    }
    return [
        "http://127.0.0.1",
        "http://localhost",
        "https://127.0.0.1",
        "https://localhost",
        "null" // file:// / some local clients send Origin: null
    ]
}

/**
 * Check whether an Origin header is allowed.
 * Missing Origin (non-browser clients) is allowed.
 * Allowlist entries may be exact origins or scheme+host prefixes (any port).
 */
export function isOriginAllowed(origin: string | undefined, allowed: string[]): boolean {
    if (!origin) return true
    const normalized = origin.trim()
    if (!normalized) return true

    for (const entry of allowed) {
        if (entry === "*") return true
        if (entry === normalized) return true
        // Prefix match: "http://localhost" matches "http://localhost:8383"
        if (normalized === entry || normalized.startsWith(entry + ":") || normalized.startsWith(entry + "/")) {
            return true
        }
        try {
            const originUrl = new URL(normalized)
            const entryUrl = new URL(entry.includes("://") ? entry : `http://${entry}`)
            if (originUrl.protocol === entryUrl.protocol && originUrl.hostname === entryUrl.hostname) {
                // If allowlist entry has no explicit port (or default), accept any port on that host
                if (!entryUrl.port || entryUrl.port === originUrl.port) {
                    return true
                }
            }
        } catch {
            // ignore invalid URLs
        }
    }
    return false
}
