# Module: lib/defaults

Shared CLI defaults.

## Table of contents

### Variables

- [DEFAULT\_API\_PORT](lib_defaults.md#default_api_port)
- [DEFAULT\_TELNET\_PORT](lib_defaults.md#default_telnet_port)

### Functions

- [resolveApiPort](lib_defaults.md#resolveapiport)
- [resolveTelnetPort](lib_defaults.md#resolvetelnetport)

## Variables

### DEFAULT\_API\_PORT

• `Const` **DEFAULT\_API\_PORT**: ``8383``

Default HTTP API port (override with IQ_API_PORT).

#### Defined in

[packages/cli/src/lib/defaults.ts:10](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/lib/defaults.ts#L10)

___

### DEFAULT\_TELNET\_PORT

• `Const` **DEFAULT\_TELNET\_PORT**: ``2323``

Default telnet listen/connect port (non-root; override with --port or IQ_PORT).

#### Defined in

[packages/cli/src/lib/defaults.ts:7](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/lib/defaults.ts#L7)

## Functions

### resolveApiPort

▸ **resolveApiPort**(): `number`

Resolve the HTTP API port from IQ_API_PORT or the default.

#### Returns

`number`

A positive TCP port number.

#### Defined in

[packages/cli/src/lib/defaults.ts:33](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/lib/defaults.ts#L33)

___

### resolveTelnetPort

▸ **resolveTelnetPort**(`argvPort?`): `number`

Resolve the telnet port from CLI argv, falling back to IQ_PORT then the default.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `argvPort?` | ``null`` \| `number` | Explicit port from `--port`, if provided. |

#### Returns

`number`

A positive TCP port number.

#### Defined in

[packages/cli/src/lib/defaults.ts:17](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/lib/defaults.ts#L17)
