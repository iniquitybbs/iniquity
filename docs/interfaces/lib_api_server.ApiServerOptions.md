# Interface: ApiServerOptions

[lib/api-server](../modules/lib_api_server.md).ApiServerOptions

## Table of contents

### Properties

- [apiToken](lib_api_server.ApiServerOptions.md#apitoken)
- [bbsRoot](lib_api_server.ApiServerOptions.md#bbsroot)
- [host](lib_api_server.ApiServerOptions.md#host)
- [port](lib_api_server.ApiServerOptions.md#port)

## Properties

### apiToken

• `Optional` **apiToken**: ``null`` \| `string`

Shared secret for Authorization: Bearer. Defaults to IQ_API_TOKEN.

#### Defined in

[packages/cli/src/lib/api-server.ts:44](https://github.com/iniquitybbs/iniquity/blob/bde859a/packages/cli/src/lib/api-server.ts#L44)

___

### bbsRoot

• `Optional` **bbsRoot**: `string`

BBS root directory (containing iniquity.json and optionally package.json). Used to build AI system context.

#### Defined in

[packages/cli/src/lib/api-server.ts:46](https://github.com/iniquitybbs/iniquity/blob/bde859a/packages/cli/src/lib/api-server.ts#L46)

___

### host

• `Optional` **host**: `string`

#### Defined in

[packages/cli/src/lib/api-server.ts:42](https://github.com/iniquitybbs/iniquity/blob/bde859a/packages/cli/src/lib/api-server.ts#L42)

___

### port

• `Optional` **port**: `number`

#### Defined in

[packages/cli/src/lib/api-server.ts:41](https://github.com/iniquitybbs/iniquity/blob/bde859a/packages/cli/src/lib/api-server.ts#L41)
