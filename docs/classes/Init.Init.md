# Class: Init

[Init](../modules/Init.md).Init

Iniquity CLI

**`Summary`**

The main entry into all iniquity cli commands that are available.

**`Implements`**

## Implements

- `CommandModule`

## Table of contents

### Constructors

- [constructor](Init.Init.md#constructor)

### Properties

- [command](Init.Init.md#command)
- [describe](Init.Init.md#describe)

### Methods

- [builder](Init.Init.md#builder)
- [handler](Init.Init.md#handler)

## Constructors

### constructor

• **new Init**()

## Properties

### command

• **command**: `string` = `"init [options]"`

#### Implementation of

yargs.CommandModule.command

#### Defined in

[packages/cli/src/commands/init.ts:123](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/commands/init.ts#L123)

___

### describe

• **describe**: `string` = `"Initialize the current directory as an iniquity 3 application."`

#### Implementation of

yargs.CommandModule.describe

#### Defined in

[packages/cli/src/commands/init.ts:124](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/commands/init.ts#L124)

## Methods

### builder

▸ **builder**(`yargs`): `Argv`<{ `name`: `string`  } & { `template`: `string`  } & { `theme`: `string`  } & { `skip-install`: `boolean`  }\>

#### Parameters

| Name | Type |
| :------ | :------ |
| `yargs` | `Argv`<{}\> |

#### Returns

`Argv`<{ `name`: `string`  } & { `template`: `string`  } & { `theme`: `string`  } & { `skip-install`: `boolean`  }\>

#### Implementation of

yargs.CommandModule.builder

#### Defined in

[packages/cli/src/commands/init.ts:126](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/commands/init.ts#L126)

___

### handler

▸ **handler**(`argv`): `Promise`<`void`\>

#### Parameters

| Name | Type |
| :------ | :------ |
| `argv` | `Object` |

#### Returns

`Promise`<`void`\>

#### Implementation of

yargs.CommandModule.handler

#### Defined in

[packages/cli/src/commands/init.ts:157](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/commands/init.ts#L157)
