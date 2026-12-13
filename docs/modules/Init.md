# Module: Init

Iniquity Init

**`Summary`**

The super cool command line interface to Iniquity.

**`Example`**

Invoking via the shell
```shell
iq init --help
```

**`Example`**

Invoking via yargs programatically
```typescript
import Init from "@iniquitybbs/cli/dist/src/commands/init"
const init: yargs.CommandModule = new Init()
```

## Table of contents

### Classes

- [Init](../classes/Init.Init.md)

### Variables

- [default](Init.md#default)

### Functions

- [copyTemplate](Init.md#copytemplate)
- [resolveTemplateDir](Init.md#resolvetemplatedir)

## Variables

### default

• `Const` **default**: `yargs.CommandModule`

#### Defined in

[packages/cli/src/commands/init.ts:186](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/commands/init.ts#L186)

## Functions

### copyTemplate

▸ **copyTemplate**(`srcDir`, `destDir`): `void`

Recursively copy a template into the destination directory.

#### Parameters

| Name | Type |
| :------ | :------ |
| `srcDir` | `string` |
| `destDir` | `string` |

#### Returns

`void`

#### Defined in

[packages/cli/src/commands/init.ts:95](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/commands/init.ts#L95)

___

### resolveTemplateDir

▸ **resolveTemplateDir**(`templateName`): `string`

Resolve a template directory from the published @iniquitybbs/templates package
or from the monorepo layout when developing locally.

#### Parameters

| Name | Type |
| :------ | :------ |
| `templateName` | `string` |

#### Returns

`string`

#### Defined in

[packages/cli/src/commands/init.ts:55](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/cli/src/commands/init.ts#L55)
