# Module: user

IQ User System

**`Summary`**

User management, authentication, and data persistence

## Table of contents

### Enumerations

- [UserAccessLevel](../enums/user.UserAccessLevel.md)

### Classes

- [IQUser](../classes/user.IQUser.md)
- [IQUserList](../classes/user.IQUserList.md)
- [JSONUserDatabase](../classes/user.JSONUserDatabase.md)

### Interfaces

- [IUserData](../interfaces/user.IUserData.md)
- [IUserDatabase](../interfaces/user.IUserDatabase.md)
- [IUserOptions](../interfaces/user.IUserOptions.md)
- [IUserStats](../interfaces/user.IUserStats.md)

### Variables

- [SCRYPT\_PARAMS](user.md#scrypt_params)

### Functions

- [getUserDatabase](user.md#getuserdatabase)
- [hashPassword](user.md#hashpassword)
- [hashPasswordLegacySha256](user.md#hashpasswordlegacysha256)
- [initUserDatabase](user.md#inituserdatabase)
- [setUserDatabase](user.md#setuserdatabase)
- [verifyPasswordHash](user.md#verifypasswordhash)

## Variables

### SCRYPT\_PARAMS

• `Const` **SCRYPT\_PARAMS**: `Object`

Default scrypt cost parameters (Node-friendly; recorded in the stored hash).

#### Type declaration

| Name | Type |
| :------ | :------ |
| `N` | ``16384`` |
| `keyLen` | ``32`` |
| `p` | ``1`` |
| `r` | ``8`` |
| `saltLen` | ``16`` |

#### Defined in

[packages/core/src/user.ts:292](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L292)

## Functions

### getUserDatabase

▸ **getUserDatabase**(): [`IUserDatabase`](../interfaces/user.IUserDatabase.md)

#### Returns

[`IUserDatabase`](../interfaces/user.IUserDatabase.md)

#### Defined in

[packages/core/src/user.ts:275](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L275)

___

### hashPassword

▸ **hashPassword**(`password`): `string`

Hash a password with salted scrypt into a self-describing string:
`scrypt$N$r$p$salt$hash` (salt and hash are hex).

#### Parameters

| Name | Type |
| :------ | :------ |
| `password` | `string` |

#### Returns

`string`

#### Defined in

[packages/core/src/user.ts:306](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L306)

___

### hashPasswordLegacySha256

▸ **hashPasswordLegacySha256**(`password`): `string`

Legacy unsalted SHA-256 hex digest (pre-scrypt users).

#### Parameters

| Name | Type |
| :------ | :------ |
| `password` | `string` |

#### Returns

`string`

#### Defined in

[packages/core/src/user.ts:319](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L319)

___

### initUserDatabase

▸ **initUserDatabase**(`bbsPath`): `void`

Initialize the user database with a BBS-specific data path

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `bbsPath` | `string` | The root directory of the BBS (where iniquity.ts lives) |

#### Returns

`void`

#### Defined in

[packages/core/src/user.ts:286](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L286)

___

### setUserDatabase

▸ **setUserDatabase**(`db`): `void`

#### Parameters

| Name | Type |
| :------ | :------ |
| `db` | [`IUserDatabase`](../interfaces/user.IUserDatabase.md) |

#### Returns

`void`

#### Defined in

[packages/core/src/user.ts:271](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L271)

___

### verifyPasswordHash

▸ **verifyPasswordHash**(`password`, `storedHash`): `Object`

Verify a password against a stored hash (scrypt or legacy SHA-256).
Returns whether it matched and whether the caller should rehash/persist an upgrade.

#### Parameters

| Name | Type |
| :------ | :------ |
| `password` | `string` |
| `storedHash` | `string` |

#### Returns

`Object`

| Name | Type |
| :------ | :------ |
| `needsUpgrade` | `boolean` |
| `ok` | `boolean` |

#### Defined in

[packages/core/src/user.ts:345](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L345)
