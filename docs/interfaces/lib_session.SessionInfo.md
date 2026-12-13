# Interface: SessionInfo

[lib/session](../modules/lib_session.md).SessionInfo

## Table of contents

### Properties

- [client](lib_session.SessionInfo.md#client)
- [encoding](lib_session.SessionInfo.md#encoding)
- [height](lib_session.SessionInfo.md#height)
- [terminalType](lib_session.SessionInfo.md#terminaltype)
- [width](lib_session.SessionInfo.md#width)

## Properties

### client

• **client**: `Object`

#### Type declaration

| Name | Type | Description |
| :------ | :------ | :------ |
| `isSyncTerm` | `boolean` | - |
| `isVtx` | `boolean` | - |
| `name` | `string` | - |
| `suggestsUtf8?` | `boolean` | True if client sent IQTERM UTF-8 handshake or TERM type suggests UTF-8 |
| `supportsFonts` | `boolean` | - |
| `supportsIceColors` | `boolean` | - |
| `version` | `string` | - |

#### Defined in

[packages/cli/src/lib/session.ts:47](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/lib/session.ts#L47)

___

### encoding

• **encoding**: [`TerminalEncoding`](../modules/lib_session.md#terminalencoding)

#### Defined in

[packages/cli/src/lib/session.ts:44](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/lib/session.ts#L44)

___

### height

• **height**: `number`

#### Defined in

[packages/cli/src/lib/session.ts:46](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/lib/session.ts#L46)

___

### terminalType

• **terminalType**: `string`

#### Defined in

[packages/cli/src/lib/session.ts:43](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/lib/session.ts#L43)

___

### width

• **width**: `number`

#### Defined in

[packages/cli/src/lib/session.ts:45](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/lib/session.ts#L45)
