# Class: IQUser

[user](../modules/user.md).IQUser

User class for managing individual users

## Table of contents

### Constructors

- [constructor](user.IQUser.md#constructor)

### Accessors

- [access](user.IQUser.md#access)
- [email](user.IQUser.md#email)
- [handle](user.IQUser.md#handle)
- [id](user.IQUser.md#id)
- [location](user.IQUser.md#location)
- [loggedIn](user.IQUser.md#loggedin)
- [realName](user.IQUser.md#realname)
- [stats](user.IQUser.md#stats)

### Methods

- [changePassword](user.IQUser.md#changepassword)
- [delete](user.IQUser.md#delete)
- [exists](user.IQUser.md#exists)
- [getCustom](user.IQUser.md#getcustom)
- [getRawData](user.IQUser.md#getrawdata)
- [hasAccess](user.IQUser.md#hasaccess)
- [incrementPosts](user.IQUser.md#incrementposts)
- [login](user.IQUser.md#login)
- [logout](user.IQUser.md#logout)
- [recordDownload](user.IQUser.md#recorddownload)
- [recordUpload](user.IQUser.md#recordupload)
- [register](user.IQUser.md#register)
- [resetPassword](user.IQUser.md#resetpassword)
- [save](user.IQUser.md#save)
- [setCustom](user.IQUser.md#setcustom)
- [update](user.IQUser.md#update)

## Constructors

### constructor

• **new IQUser**(`options`)

#### Parameters

| Name | Type |
| :------ | :------ |
| `options` | [`IUserOptions`](../interfaces/user.IUserOptions.md) |

#### Defined in

[packages/core/src/user.ts:393](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L393)

## Accessors

### access

• `get` **access**(): [`UserAccessLevel`](../enums/user.UserAccessLevel.md)

Get user access level

#### Returns

[`UserAccessLevel`](../enums/user.UserAccessLevel.md)

#### Defined in

[packages/core/src/user.ts:421](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L421)

• `set` **access**(`level`): `void`

Set user access level

#### Parameters

| Name | Type |
| :------ | :------ |
| `level` | [`UserAccessLevel`](../enums/user.UserAccessLevel.md) |

#### Returns

`void`

#### Defined in

[packages/core/src/user.ts:428](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L428)

___

### email

• `get` **email**(): `string`

Get user email

#### Returns

`string`

#### Defined in

[packages/core/src/user.ts:437](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L437)

___

### handle

• `get` **handle**(): `string`

Get user handle

#### Returns

`string`

#### Defined in

[packages/core/src/user.ts:407](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L407)

___

### id

• `get` **id**(): `number`

Get user ID

#### Returns

`number`

#### Defined in

[packages/core/src/user.ts:414](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L414)

___

### location

• `get` **location**(): `string`

Get user location

#### Returns

`string`

#### Defined in

[packages/core/src/user.ts:451](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L451)

___

### loggedIn

• `get` **loggedIn**(): `boolean`

Check if user is currently logged in

#### Returns

`boolean`

#### Defined in

[packages/core/src/user.ts:481](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L481)

___

### realName

• `get` **realName**(): `string`

Get user real name

#### Returns

`string`

#### Defined in

[packages/core/src/user.ts:444](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L444)

___

### stats

• `get` **stats**(): [`IUserStats`](../interfaces/user.IUserStats.md)

Get user statistics

#### Returns

[`IUserStats`](../interfaces/user.IUserStats.md)

#### Defined in

[packages/core/src/user.ts:458](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L458)

## Methods

### changePassword

▸ **changePassword**(`oldPassword`, `newPassword`): `boolean`

Change password

#### Parameters

| Name | Type |
| :------ | :------ |
| `oldPassword` | `string` |
| `newPassword` | `string` |

#### Returns

`boolean`

#### Defined in

[packages/core/src/user.ts:679](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L679)

___

### delete

▸ **delete**(): `boolean`

Delete user

#### Returns

`boolean`

#### Defined in

[packages/core/src/user.ts:587](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L587)

___

### exists

▸ **exists**(): `boolean`

Check if user exists in database

#### Returns

`boolean`

#### Defined in

[packages/core/src/user.ts:474](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L474)

___

### getCustom

▸ **getCustom**(`key`): `any`

Get custom user property

#### Parameters

| Name | Type |
| :------ | :------ |
| `key` | `string` |

#### Returns

`any`

#### Defined in

[packages/core/src/user.ts:600](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L600)

___

### getRawData

▸ **getRawData**(): ``null`` \| [`IUserData`](../interfaces/user.IUserData.md)

Get raw user data

#### Returns

``null`` \| [`IUserData`](../interfaces/user.IUserData.md)

#### Defined in

[packages/core/src/user.ts:659](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L659)

___

### hasAccess

▸ **hasAccess**(`requiredLevel`): `boolean`

Check if user has required access level

#### Parameters

| Name | Type |
| :------ | :------ |
| `requiredLevel` | [`UserAccessLevel`](../enums/user.UserAccessLevel.md) |

#### Returns

`boolean`

#### Defined in

[packages/core/src/user.ts:620](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L620)

___

### incrementPosts

▸ **incrementPosts**(): `void`

Increment post count

#### Returns

`void`

#### Defined in

[packages/core/src/user.ts:627](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L627)

___

### login

▸ **login**(`password?`): `boolean`

Attempt to login

#### Parameters

| Name | Type |
| :------ | :------ |
| `password?` | `string` |

#### Returns

`boolean`

#### Defined in

[packages/core/src/user.ts:503](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L503)

___

### logout

▸ **logout**(): `void`

Logout user

#### Returns

`void`

#### Defined in

[packages/core/src/user.ts:538](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L538)

___

### recordDownload

▸ **recordDownload**(`bytes`): `void`

Record download

#### Parameters

| Name | Type |
| :------ | :------ |
| `bytes` | `number` |

#### Returns

`void`

#### Defined in

[packages/core/src/user.ts:648](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L648)

___

### recordUpload

▸ **recordUpload**(`bytes`): `void`

Record upload

#### Parameters

| Name | Type |
| :------ | :------ |
| `bytes` | `number` |

#### Returns

`void`

#### Defined in

[packages/core/src/user.ts:637](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L637)

___

### register

▸ **register**(`password?`): `boolean`

Register a new user

#### Parameters

| Name | Type |
| :------ | :------ |
| `password?` | `string` |

#### Returns

`boolean`

#### Defined in

[packages/core/src/user.ts:551](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L551)

___

### resetPassword

▸ **resetPassword**(`newPassword`): `boolean`

Reset password (admin function)

#### Parameters

| Name | Type |
| :------ | :------ |
| `newPassword` | `string` |

#### Returns

`boolean`

#### Defined in

[packages/core/src/user.ts:690](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L690)

___

### save

▸ **save**(): `boolean`

Save user data

#### Returns

`boolean`

#### Defined in

[packages/core/src/user.ts:579](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L579)

___

### setCustom

▸ **setCustom**(`key`, `value`): `void`

Set custom user property

#### Parameters

| Name | Type |
| :------ | :------ |
| `key` | `string` |
| `value` | `any` |

#### Returns

`void`

#### Defined in

[packages/core/src/user.ts:607](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L607)

___

### update

▸ **update**(`updates`): `boolean`

Update user data

#### Parameters

| Name | Type |
| :------ | :------ |
| `updates` | `Partial`<[`IUserData`](../interfaces/user.IUserData.md)\> |

#### Returns

`boolean`

#### Defined in

[packages/core/src/user.ts:666](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L666)
