/**
 * Shared CLI defaults.
 * @module lib/defaults
 */

/** Default telnet listen/connect port (non-root; override with --port or IQ_PORT). */
export const DEFAULT_TELNET_PORT = 2323

/** Default HTTP API port (override with IQ_API_PORT). */
export const DEFAULT_API_PORT = 8383

/**
 * Resolve the telnet port from CLI argv, falling back to IQ_PORT then the default.
 * @param argvPort Explicit port from `--port`, if provided.
 * @returns A positive TCP port number.
 */
export function resolveTelnetPort(argvPort?: number | null): number {
    if (typeof argvPort === "number" && Number.isFinite(argvPort) && argvPort > 0) return argvPort

    const raw = process.env.IQ_PORT
    if (raw !== undefined && raw !== "") {
        const n = Number.parseInt(raw, 10)
        if (Number.isFinite(n) && n > 0) return n
    }

    return DEFAULT_TELNET_PORT
}

/**
 * Resolve the HTTP API port from IQ_API_PORT or the default.
 * @returns A positive TCP port number.
 */
export function resolveApiPort(): number {
    const raw = process.env.IQ_API_PORT
    if (raw === undefined || raw === "") return DEFAULT_API_PORT
    const n = Number.parseInt(raw, 10)
    return Number.isFinite(n) && n > 0 ? n : DEFAULT_API_PORT
}
