# Class: IQUserList

[user](../modules/user.md).IQUserList

User list utilities

## Table of contents

### Constructors

- [constructor](user.IQUserList.md#constructor)

### Methods

- [all](user.IQUserList.md#all)
- [byAccessLevel](user.IQUserList.md#byaccesslevel)
- [count](user.IQUserList.md#count)
- [findByEmail](user.IQUserList.md#findbyemail)
- [findByHandle](user.IQUserList.md#findbyhandle)
- [newest](user.IQUserList.md#newest)
- [recentlyActive](user.IQUserList.md#recentlyactive)
- [topByCalls](user.IQUserList.md#topbycalls)
- [topByPosts](user.IQUserList.md#topbyposts)

## Constructors

### constructor

• **new IQUserList**()

#### Defined in

[packages/core/src/user.ts:703](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L703)

## Methods

### all

▸ **all**(): [`IUserData`](../interfaces/user.IUserData.md)[]

Get all users

#### Returns

[`IUserData`](../interfaces/user.IUserData.md)[]

#### Defined in

[packages/core/src/user.ts:710](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L710)

___

### byAccessLevel

▸ **byAccessLevel**(`level`): [`IUserData`](../interfaces/user.IUserData.md)[]

Get users by access level

#### Parameters

| Name | Type |
| :------ | :------ |
| `level` | [`UserAccessLevel`](../enums/user.UserAccessLevel.md) |

#### Returns

[`IUserData`](../interfaces/user.IUserData.md)[]

#### Defined in

[packages/core/src/user.ts:745](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L745)

___

### count

▸ **count**(): `number`

Get user count

#### Returns

`number`

#### Defined in

[packages/core/src/user.ts:717](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L717)

___

### findByEmail

▸ **findByEmail**(`email`): ``null`` \| [`IQUser`](user.IQUser.md)

Find user by email

#### Parameters

| Name | Type |
| :------ | :------ |
| `email` | `string` |

#### Returns

``null`` \| [`IQUser`](user.IQUser.md)

#### Defined in

[packages/core/src/user.ts:734](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L734)

___

### findByHandle

▸ **findByHandle**(`handle`): ``null`` \| [`IQUser`](user.IQUser.md)

Find user by handle

#### Parameters

| Name | Type |
| :------ | :------ |
| `handle` | `string` |

#### Returns

``null`` \| [`IQUser`](user.IQUser.md)

#### Defined in

[packages/core/src/user.ts:724](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L724)

___

### newest

▸ **newest**(`limit?`): [`IUserData`](../interfaces/user.IUserData.md)[]

Get new users

#### Parameters

| Name | Type | Default value |
| :------ | :------ | :------ |
| `limit` | `number` | `10` |

#### Returns

[`IUserData`](../interfaces/user.IUserData.md)[]

#### Defined in

[packages/core/src/user.ts:782](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L782)

___

### recentlyActive

▸ **recentlyActive**(`limit?`): [`IUserData`](../interfaces/user.IUserData.md)[]

Get recently active users

#### Parameters

| Name | Type | Default value |
| :------ | :------ | :------ |
| `limit` | `number` | `10` |

#### Returns

[`IUserData`](../interfaces/user.IUserData.md)[]

#### Defined in

[packages/core/src/user.ts:772](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L772)

___

### topByCalls

▸ **topByCalls**(`limit?`): [`IUserData`](../interfaces/user.IUserData.md)[]

Get top users by calls

#### Parameters

| Name | Type | Default value |
| :------ | :------ | :------ |
| `limit` | `number` | `10` |

#### Returns

[`IUserData`](../interfaces/user.IUserData.md)[]

#### Defined in

[packages/core/src/user.ts:752](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L752)

___

### topByPosts

▸ **topByPosts**(`limit?`): [`IUserData`](../interfaces/user.IUserData.md)[]

Get top users by posts

#### Parameters

| Name | Type | Default value |
| :------ | :------ | :------ |
| `limit` | `number` | `10` |

#### Returns

[`IUserData`](../interfaces/user.IUserData.md)[]

#### Defined in

[packages/core/src/user.ts:762](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/user.ts#L762)
