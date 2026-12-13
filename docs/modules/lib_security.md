# Module: lib/security

Shared security helpers for network bind defaults and token checks.

## Table of contents

### Variables

- [DEFAULT\_BIND\_HOST](lib_security.md#default_bind_host)
- [DEFAULT\_WS\_MAX\_PAYLOAD](lib_security.md#default_ws_max_payload)

### Functions

- [isLoopbackHost](lib_security.md#isloopbackhost)
- [isOriginAllowed](lib_security.md#isoriginallowed)
- [parseBearerToken](lib_security.md#parsebearertoken)
- [resolveBindHost](lib_security.md#resolvebindhost)
- [resolveWsAllowedOrigins](lib_security.md#resolvewsallowedorigins)
- [timingSafeEqualString](lib_security.md#timingsafeequalstring)
- [warnIfNonLoopback](lib_security.md#warnifnonloopback)

## Variables

### DEFAULT\_BIND\_HOST

• `Const` **DEFAULT\_BIND\_HOST**: ``"127.0.0.1"``

Default bind address: loopback only.

#### Defined in

[packages/cli/src/lib/security.ts:9](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/lib/security.ts#L9)

___

### DEFAULT\_WS\_MAX\_PAYLOAD

• `Const` **DEFAULT\_WS\_MAX\_PAYLOAD**: `number`

Sensible WebSocket max payload (64 KiB) for terminal I/O.

#### Defined in

[packages/cli/src/lib/security.ts:12](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/lib/security.ts#L12)

## Functions

### isLoopbackHost

▸ **isLoopbackHost**(`host`): `boolean`

True when host is a loopback / localhost address.

#### Parameters

| Name | Type |
| :------ | :------ |
| `host` | `string` |

#### Returns

`boolean`

#### Defined in

[packages/cli/src/lib/security.ts:17](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/lib/security.ts#L17)

___

### isOriginAllowed

▸ **isOriginAllowed**(`origin`, `allowed`): `boolean`

Check whether an Origin header is allowed.
Missing Origin (non-browser clients) is allowed.
Allowlist entries may be exact origins or scheme+host prefixes (any port).

#### Parameters

| Name | Type |
| :------ | :------ |
| `origin` | `undefined` \| `string` |
| `allowed` | `string`[] |

#### Returns

`boolean`

#### Defined in

[packages/cli/src/lib/security.ts:96](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/lib/security.ts#L96)

___

### parseBearerToken

▸ **parseBearerToken**(`authorization`): `string` \| ``null``

Extract Bearer token from an Authorization header value.

#### Parameters

| Name | Type |
| :------ | :------ |
| `authorization` | `undefined` \| `string` \| `string`[] |

#### Returns

`string` \| ``null``

#### Defined in

[packages/cli/src/lib/security.ts:63](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/lib/security.ts#L63)

___

### resolveBindHost

▸ **resolveBindHost**(`explicit?`, `envValue?`): `string`

Resolve a bind host from explicit option, env var, then default loopback.

#### Parameters

| Name | Type |
| :------ | :------ |
| `explicit?` | ``null`` \| `string` |
| `envValue?` | ``null`` \| `string` |

#### Returns

`string`

#### Defined in

[packages/cli/src/lib/security.ts:25](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/lib/security.ts#L25)

___

### resolveWsAllowedOrigins

▸ **resolveWsAllowedOrigins**(`envValue?`): `string`[]

Parse a comma-separated origin allowlist.
Empty / unset yields safe local defaults.

#### Parameters

| Name | Type |
| :------ | :------ |
| `envValue?` | ``null`` \| `string` |

#### Returns

`string`[]

#### Defined in

[packages/cli/src/lib/security.ts:74](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/lib/security.ts#L74)

___

### timingSafeEqualString

▸ **timingSafeEqualString**(`a`, `b`): `boolean`

Timing-safe comparison of two strings (UTF-8). Returns false if lengths differ.

#### Parameters

| Name | Type |
| :------ | :------ |
| `a` | `string` |
| `b` | `string` |

#### Returns

`boolean`

#### Defined in

[packages/cli/src/lib/security.ts:48](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/lib/security.ts#L48)

___

### warnIfNonLoopback

▸ **warnIfNonLoopback**(`service`, `host`, `port`): `void`

Log a clear warning when binding to a non-loopback address.

#### Parameters

| Name | Type |
| :------ | :------ |
| `service` | `string` |
| `host` | `string` |
| `port` | `number` |

#### Returns

`void`

#### Defined in

[packages/cli/src/lib/security.ts:36](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/lib/security.ts#L36)
