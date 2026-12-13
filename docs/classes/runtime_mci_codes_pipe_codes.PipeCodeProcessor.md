# Class: PipeCodeProcessor

[runtime/mci/codes/pipe-codes](../modules/runtime_mci_codes_pipe_codes.md).PipeCodeProcessor

## Table of contents

### Constructors

- [constructor](runtime_mci_codes_pipe_codes.PipeCodeProcessor.md#constructor)

### Methods

- [getResetSequence](runtime_mci_codes_pipe_codes.PipeCodeProcessor.md#getresetsequence)
- [process](runtime_mci_codes_pipe_codes.PipeCodeProcessor.md#process)
- [processPipeCode](runtime_mci_codes_pipe_codes.PipeCodeProcessor.md#processpipecode)
- [reset](runtime_mci_codes_pipe_codes.PipeCodeProcessor.md#reset)

## Constructors

### constructor

• **new PipeCodeProcessor**()

## Methods

### getResetSequence

▸ **getResetSequence**(): `string`

#### Returns

`string`

#### Defined in

[packages/core/src/mci/codes/pipe-codes.ts:178](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/mci/codes/pipe-codes.ts#L178)

___

### process

▸ **process**(`text`): `string`

#### Parameters

| Name | Type |
| :------ | :------ |
| `text` | `string` |

#### Returns

`string`

#### Defined in

[packages/core/src/mci/codes/pipe-codes.ts:138](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/mci/codes/pipe-codes.ts#L138)

___

### processPipeCode

▸ **processPipeCode**(`code`): ``null`` \| [`PipeCodeResult`](../interfaces/runtime_mci_codes_pipe_codes.PipeCodeResult.md)

#### Parameters

| Name | Type |
| :------ | :------ |
| `code` | `string` |

#### Returns

``null`` \| [`PipeCodeResult`](../interfaces/runtime_mci_codes_pipe_codes.PipeCodeResult.md)

#### Defined in

[packages/core/src/mci/codes/pipe-codes.ts:101](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/mci/codes/pipe-codes.ts#L101)

___

### reset

▸ **reset**(): `void`

#### Returns

`void`

#### Defined in

[packages/core/src/mci/codes/pipe-codes.ts:171](https://github.com/iniquitybbs/iniquity/blob/e17c6a4/packages/core/src/mci/codes/pipe-codes.ts#L171)
