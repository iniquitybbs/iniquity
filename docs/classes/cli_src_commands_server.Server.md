# Class: Server

[cli/src/commands/server](../modules/cli_src_commands_server.md).Server

Iniquity Server

**`Summary`**

The main entry into all iniquity cli commands that are available.

**`Implements`**

## Implements

- `CommandModule`

## Table of contents

### Constructors

- [constructor](cli_src_commands_server.Server.md#constructor)

### Properties

- [command](cli_src_commands_server.Server.md#command)
- [describe](cli_src_commands_server.Server.md#describe)

### Methods

- [builder](cli_src_commands_server.Server.md#builder)
- [handler](cli_src_commands_server.Server.md#handler)

## Constructors

### constructor

• **new Server**()

## Properties

### command

• **command**: `string` = `"server [action]"`

#### Implementation of

yargs.CommandModule.command

#### Defined in

[packages/cli/src/commands/server.ts:55](https://github.com/iniquitybbs/iniquity/blob/bde859a/packages/cli/src/commands/server.ts#L55)

___

### describe

• **describe**: `string` = `"Control your iniquity bbs server."`

#### Implementation of

yargs.CommandModule.describe

#### Defined in

[packages/cli/src/commands/server.ts:56](https://github.com/iniquitybbs/iniquity/blob/bde859a/packages/cli/src/commands/server.ts#L56)

## Methods

### builder

▸ **builder**(`yargs`): `Argv`<{ `port`: `number`  } & { `host`: `undefined` \| `string`  } & { `program`: `string`  } & { `install`: `boolean`  } & { `watch`: `boolean`  } & { `start`: `undefined` \| `string`  } & { `stop`: `undefined` \| `string`  } & { `restart`: `undefined` \| `string`  }\>

#### Parameters

| Name | Type |
| :------ | :------ |
| `yargs` | `Argv`<{}\> |

#### Returns

`Argv`<{ `port`: `number`  } & { `host`: `undefined` \| `string`  } & { `program`: `string`  } & { `install`: `boolean`  } & { `watch`: `boolean`  } & { `start`: `undefined` \| `string`  } & { `stop`: `undefined` \| `string`  } & { `restart`: `undefined` \| `string`  }\>

#### Implementation of

yargs.CommandModule.builder

#### Defined in

[packages/cli/src/commands/server.ts:59](https://github.com/iniquitybbs/iniquity/blob/bde859a/packages/cli/src/commands/server.ts#L59)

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

[packages/cli/src/commands/server.ts:100](https://github.com/iniquitybbs/iniquity/blob/bde859a/packages/cli/src/commands/server.ts#L100)
