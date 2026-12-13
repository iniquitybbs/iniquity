# Class: TelnetServer

[lib/telnet](../modules/lib_telnet.md).TelnetServer

## Table of contents

### Constructors

- [constructor](lib_telnet.TelnetServer.md#constructor)

### Methods

- [getActiveSessions](lib_telnet.TelnetServer.md#getactivesessions)
- [getBBSServerInfo](lib_telnet.TelnetServer.md#getbbsserverinfo)
- [getConnectionCount](lib_telnet.TelnetServer.md#getconnectioncount)
- [getServerInfo](lib_telnet.TelnetServer.md#getserverinfo)
- [handleWebSocketConnection](lib_telnet.TelnetServer.md#handlewebsocketconnection)
- [start](lib_telnet.TelnetServer.md#start)
- [stop](lib_telnet.TelnetServer.md#stop)

## Constructors

### constructor

• **new TelnetServer**(`options?`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `options` | [`TelnetServerOptions`](../interfaces/lib_telnet.TelnetServerOptions.md) |

#### Defined in

[packages/cli/src/lib/telnet.ts:59](https://github.com/iniquitybbs/iniquity/blob/bde859a/packages/cli/src/lib/telnet.ts#L59)

## Methods

### getActiveSessions

▸ **getActiveSessions**(): [`Session`](lib_session.Session.md)[]

Get all active sessions

#### Returns

[`Session`](lib_session.Session.md)[]

#### Defined in

[packages/cli/src/lib/telnet.ts:77](https://github.com/iniquitybbs/iniquity/blob/bde859a/packages/cli/src/lib/telnet.ts#L77)

___

### getBBSServerInfo

▸ **getBBSServerInfo**(): `Object`

Get server info in BBS API format

#### Returns

`Object`

| Name | Type |
| :------ | :------ |
| `host` | `string` |
| `port` | `number` |
| `sessions` | `SessionInfo`[] |
| `uptime` | `number` |

#### Defined in

[packages/cli/src/lib/telnet.ts:96](https://github.com/iniquitybbs/iniquity/blob/bde859a/packages/cli/src/lib/telnet.ts#L96)

___

### getConnectionCount

▸ **getConnectionCount**(): `number`

Get the number of active connections

#### Returns

`number`

#### Defined in

[packages/cli/src/lib/telnet.ts:70](https://github.com/iniquitybbs/iniquity/blob/bde859a/packages/cli/src/lib/telnet.ts#L70)

___

### getServerInfo

▸ **getServerInfo**(): `Object`

Get server info

#### Returns

`Object`

| Name | Type |
| :------ | :------ |
| `connections` | `number` |
| `host` | `string` |
| `port` | `number` |
| `uptime` | `number` |

#### Defined in

[packages/cli/src/lib/telnet.ts:84](https://github.com/iniquitybbs/iniquity/blob/bde859a/packages/cli/src/lib/telnet.ts#L84)

___

### handleWebSocketConnection

▸ **handleWebSocketConnection**(`ws`, `remoteAddress?`): `void`

Handle a new WebSocket connection (same BBS session as TCP, different transport).
Call this from the HTTP server's WebSocket upgrade handler so web/desktop clients get a session.

#### Parameters

| Name | Type |
| :------ | :------ |
| `ws` | `WebSocket` |
| `remoteAddress?` | `string` |

#### Returns

`void`

#### Defined in

[packages/cli/src/lib/telnet.ts:255](https://github.com/iniquitybbs/iniquity/blob/bde859a/packages/cli/src/lib/telnet.ts#L255)

___

### start

▸ **start**(): `Promise`<`void`\>

Start the Telnet server

#### Returns

`Promise`<`void`\>

#### Defined in

[packages/cli/src/lib/telnet.ts:123](https://github.com/iniquitybbs/iniquity/blob/bde859a/packages/cli/src/lib/telnet.ts#L123)

___

### stop

▸ **stop**(): `Promise`<`void`\>

Stop the Telnet server

#### Returns

`Promise`<`void`\>

#### Defined in

[packages/cli/src/lib/telnet.ts:173](https://github.com/iniquitybbs/iniquity/blob/bde859a/packages/cli/src/lib/telnet.ts#L173)
