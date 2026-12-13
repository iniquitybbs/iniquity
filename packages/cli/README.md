# @iniquitybbs/cli

The command-line interface and telnet server for building and running Iniquity BBS applications.

## Overview

`@iniquitybbs/cli` is the execution environment for BBS applications built with `@iniquitybbs/core`. It provides:

- **CLI tool** (`iq` command) for BBS project management
- **Telnet server** for running your BBS over the network
- **TypeScript executor** with hot reload support
- **Session management** implementing the IQOutput interface

## Installation

```bash
# Global installation (recommended for CLI usage)
npm install -g @iniquitybbs/cli

# Or local installation for development
npm install --save-dev @iniquitybbs/cli
```

Verify installation:

```bash
iq --version
```

## Quick Start

```bash
# Create a new BBS project
iq init

# Start the BBS with hot reload
iq server start --watch

# Connect from another terminal
iq term

# Or connect with SyncTerm
# telnet://localhost:2323
```

---

## What is @iniquitybbs/cli?

This package is the **execution environment** that bridges your BBS application (built with `@iniquitybbs/core`) and the network.

**It provides:**
- CLI commands for project initialization and server management
- Telnet server with multi-node support
- TypeScript/JavaScript program executor
- Session management (telnet protocol, ANSI rendering, user I/O)
- IQOutput implementation for @iniquitybbs/core

**It does NOT provide:**
- BBS API for building applications (that's `@iniquitybbs/core`)
- Menu systems, artwork rendering, user management (that's `@iniquitybbs/core`)

Think of it as: **@iniquitybbs/cli runs your BBS, @iniquitybbs/core is what you build with.**

---

## Architecture

```
┌────────────────────────────────────────┐
│        Your BBS Application            │
│         (iniquity.ts)                  │
│   import { bbs, screen } from "core"   │
└────────────────────────────────────────┘
                  │
                  ▼
┌────────────────────────────────────────┐
│      @iniquitybbs/cli             │
│                                        │
│  • CLI Tool (iq commands)              │
│  • Telnet Server (multi-node)          │
│  • TypeScript Executor (tsx)           │
│  • Session (IQOutput implementation)   │
└────────────────────────────────────────┘
                  │
                  ▼
┌────────────────────────────────────────┐
│       @iniquitybbs/core                │
│         (BBS API + Runtime)            │
└────────────────────────────────────────┘
                  │
                  ▼
        Network (Telnet/SSH)
```

---

## CLI Commands

### `iq init`

Initialize a new BBS project in the current directory.

```bash
iq init
```

**Creates (from `@iniquitybbs/templates`):**
- `iniquity.ts` starter BBS program
- `package.json` and related project files
- `assets/` directory for ANSI artwork
- `.nvmrc` / `.vscode` settings when present in the template

```bash
iq init --template eternity
iq init --template euphoria
iq init --skip-install   # scaffold only; skip npm install
```

### `iq server start`

Start the Telnet server and the built-in HTTP API in one process. No Redis or external API server required.

```bash
iq server start [options]
```

**Options:**
- `--port <number>` - Telnet port (default: 2323, or `IQ_PORT`)
- `--host <address>` - Bind host for Telnet and HTTP API (default: `127.0.0.1`). Use `0.0.0.0` only when you intentionally want network exposure.
- `--program <file>` - BBS program to run (default: iniquity.ts)
- `--watch` - Auto-reload on file changes (see Development Workflow)
- `--install` - Install BBS app dependencies before start

**Servers started:**
- **Telnet** – BBS connections on `--port` (default 2323; override with `--port` or `IQ_PORT`), bound to loopback by default.
- **HTTP API** – Listens on port **8383** (override with `IQ_API_PORT`), also loopback by default. Provides `POST /api/v1/ai` for AI (Ollama), `GET /api/v1/health`, `/term`, and `/ws`. Set `INIQ_AI_URL` in your BBS if the API is elsewhere.

#### Network & security environment variables

| Variable | Purpose | Default |
|---|---|---|
| `IQ_PORT` | Telnet port (overrides `--port` default) | `2323` |
| `IQ_TELNET_HOST` | Telnet bind address (overrides `--host` for Telnet) | `127.0.0.1` |
| `IQ_API_HOST` | HTTP API bind address (overrides `--host` for API) | `127.0.0.1` |
| `IQ_API_PORT` | HTTP API port | `8383` |
| `IQ_API_TOKEN` | Shared secret for `POST /api/v1/ai` (`Authorization: Bearer <token>`). Also used as the default `/ws` token when `IQ_WS_TOKEN` is unset. | _(unset)_ |
| `IQ_WS_TOKEN` | Optional shared secret for `/ws` (query `?token=` or first auth message) | falls back to `IQ_API_TOKEN` |
| `IQ_WS_ORIGINS` | Comma-separated Origin allowlist for `/ws` | local `http(s)://127.0.0.1` and `http(s)://localhost` (any port) |

**Auth behavior:**
- `GET /api/v1/health` is always unauthenticated.
- When `IQ_API_TOKEN` is set, `POST /api/v1/ai` requires `Authorization: Bearer <token>` (compared with a timing-safe check).
- When no token is configured and the API is bound outside loopback, `/api/v1/ai` is disabled (`403`).
- On loopback without a token, `/api/v1/ai` remains available for local development.
- `/ws` rejects disallowed `Origin` headers, caps inbound frames (`maxPayload` 64 KiB), and requires a token when `IQ_WS_TOKEN` / `IQ_API_TOKEN` is configured.
- Binding to a non-loopback address logs a clear warning.

**Optional for AI chat:**
- **Ollama** – For the Euphoria template’s “AI Chat”, run Ollama locally and pull a model: `ollama run gemma3:1b`. The API proxies requests to `http://127.0.0.1:11434` (override with `OLLAMA_HOST`).

**Examples:**

```bash
# Start with defaults (Telnet + API on 127.0.0.1)
iq server start

# Start with hot reload
iq server start --watch

# Start Telnet on custom port
iq server start --port 8023

# Expose on all interfaces (requires IQ_API_TOKEN for AI / recommended for /ws)
IQ_API_TOKEN=secret iq server start --host 0.0.0.0

# Run specific program
iq server start --program mybbs.ts
```

### `iq term`

Built-in terminal client for connecting to localhost.

```bash
iq term
```

Connects to `localhost:2323` for quick testing without external terminal emulators.

---

## Creating a BBS

Create `iniquity.ts` in your project root:

```typescript
import { bbs, screen } from "@iniquitybbs/core"

// Set terminal dimensions
screen.setResolution(132, 37)

// Register menus
bbs.menu("main", {
    art: "main.ans",
    items: [
        { key: "M", label: "Messages", goto: "messages" },
        { key: "F", label: "Files", goto: "files" },
        { key: "Q", label: "Quit", action: "quit" }
    ]
})

// Start the BBS
bbs.start(async () => {
    await bbs.art("welcome.ans", { clearScreen: true, pauseAfter: true })
    await bbs.showMenu("main")
})
```

See [@iniquitybbs/core documentation](https://www.npmjs.com/package/@iniquitybbs/core) for complete BBS API reference.

---

## Development Workflow

**1. Initialize project:**
```bash
mkdir mybbs && cd mybbs
iq init
```

**2. Edit your BBS:**
```typescript
// Edit iniquity.ts with your menus and features
```

**3. Start with hot reload:**
```bash
iq server start --watch
```

**4. Test:**
```bash
# In another terminal
iq term

# Or use SyncTerm/NetRunner
# telnet://localhost:2323
```

**5. Make changes:**
- Edit `iniquity.ts`
- Server automatically reloads
- Reconnect to see changes

---

## Key Components

### TelnetServer

Multi-node telnet server managing connections and sessions.

```typescript
import { TelnetServer } from "@iniquitybbs/cli"

const server = new TelnetServer({
    port: 2323,
    programPath: './iniquity.ts'
})

await server.start()
```

### Session

Implements `IQOutput` interface for telnet protocol communication.

```typescript
import { Session } from "@iniquitybbs/cli"

// Session handles:
// - Telnet protocol negotiation
// - ANSI rendering to network
// - User input from telnet client
// - MCI code processing
```

### Executor

Runs TypeScript BBS programs with `tsx` on-the-fly compilation.

```typescript
import { executeProgram, Runtime } from "@iniquitybbs/cli"

const runtime = new Runtime(session)
await executeProgram('./iniquity.ts', runtime, session)
```

---

## Configuration

### .iniquity/ Directory

Created by `iq init`:

```
.iniquity/
├── .nvmrc              # Node version (Node 26 LTS)
├── package.json        # Dependencies (@iniquitybbs/core)
└── tsconfig.json       # TypeScript config
```

### Project Structure

```
mybbs/
├── .iniquity/          # Iniquity environment
├── assets/             # ANSI artwork (.ans files)
├── data/               # User/group databases
├── iniquity.ts         # Your BBS program
└── iniquity.json       # BBS configuration (optional)
```

---

## Examples

**Minimal BBS:**

```typescript
import { bbs } from "@iniquitybbs/core"

bbs.start(async () => {
    await bbs.popup("Welcome", "Hello, caller!")
})
```

**Full-Featured:**

See [Euphoria template](../templates/src/euphoria) for a complete example with:
- Menu system
- User authentication
- Event bus
- Data-driven artwork

---

## API Reference

### Exports

```typescript
// Server / networking
export { TelnetServer } from './lib/telnet'
export { startApiServer } from './lib/api-server'
export { attachWebSocketServer } from './lib/ws-bbs-server'
export { DEFAULT_TELNET_PORT, DEFAULT_API_PORT, DEFAULT_BIND_HOST } from './lib'

// Session
export { Session } from './lib/session'

// Executor
export { executeProgram, executeCode } from './lib/executor'

// Core re-exports
export { Runtime, setGlobalRuntime, getGlobalRuntime } from '@iniquitybbs/core'
```

**Note:** For BBS development, import from `@iniquitybbs/core`, not this package. This package is for running BBSs, not building them.

---

## Requirements

- **Node.js**: v22 or higher (Node 26 LTS recommended; see repo `.nvmrc`)
- **OS**: macOS, Linux, Windows (with WSL)
- **Terminal**: SyncTerm, NetRunner, xterm, or any ANSI-capable terminal
- **Defaults**: Telnet port `2323`, HTTP API port `8383`, bind host `127.0.0.1`

---

## License

MIT

## Links

- [Iniquity BBS](http://iniquitybbs.com)
- [@iniquitybbs/core](https://www.npmjs.com/package/@iniquitybbs/core) - Build your BBS
- [@iniquitybbs/templates](https://www.npmjs.com/package/@iniquitybbs/templates) - Example BBSs
- [GitHub Repository](https://github.com/iniquitybbs/iniquity)
- [Issues](https://github.com/iniquitybbs/iniquity/issues)
