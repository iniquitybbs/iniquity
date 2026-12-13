# Interface: WsBbsServerOptions

[lib/ws-bbs-server](../modules/lib_ws_bbs_server.md).WsBbsServerOptions

## Table of contents

### Properties

- [allowedOrigins](lib_ws_bbs_server.WsBbsServerOptions.md#allowedorigins)
- [maxPayload](lib_ws_bbs_server.WsBbsServerOptions.md#maxpayload)
- [token](lib_ws_bbs_server.WsBbsServerOptions.md#token)

## Properties

### allowedOrigins

• `Optional` **allowedOrigins**: `string`[]

Allowed Origin values (exact or host prefix). Defaults from IQ_WS_ORIGINS or local safe list.

#### Defined in

[packages/cli/src/lib/ws-bbs-server.ts:38](https://github.com/iniquitybbs/iniquity/blob/bde859a/packages/cli/src/lib/ws-bbs-server.ts#L38)

___

### maxPayload

• `Optional` **maxPayload**: `number`

Max inbound WebSocket frame size in bytes.

#### Defined in

[packages/cli/src/lib/ws-bbs-server.ts:42](https://github.com/iniquitybbs/iniquity/blob/bde859a/packages/cli/src/lib/ws-bbs-server.ts#L42)

___

### token

• `Optional` **token**: ``null`` \| `string`

Optional shared secret. Defaults to IQ_WS_TOKEN (falls back to IQ_API_TOKEN if unset).

#### Defined in

[packages/cli/src/lib/ws-bbs-server.ts:40](https://github.com/iniquitybbs/iniquity/blob/bde859a/packages/cli/src/lib/ws-bbs-server.ts#L40)
