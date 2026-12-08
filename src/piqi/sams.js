// SAMs (Simple Assessment Modules): small JavaScript functions that each test one thing.
//
// Each SAM carries the metadata from the PIQI SAM schema (piqi-sam-schema.json), including its
// Healthcare Data Quality Taxonomy (HDQT) dimension, plus a `run` function:
//   run(value, params) => { pass: boolean, message: string }
//     value  = the PIQI attribute value under test (e.g. the LAB_TEST codeable concept)
//     params = parameters supplied by the rubric criterion
// The source of each `run` function is shown on-screen, so keep them short and readable.
//
// Mnemonics follow the standard PIQI SAM catalog where an equivalent exists
// (Attr_IsPopulated, Attr_IsDate, Concept_IsValidMember, RangeValue_IsValid).
// The others are local to this exercise and are marked with source "Learn PIQI".

const defineSam = (sam) => ({
  description: null,
  conditionalSamMnemonic: null,
  prerequisiteSamMnemonic: null,
  executionTypeMnemonic: 'Primitive_Logic',
  createdDateTime: '2026-12-08',
  modifiedDateTime: '2026-12-08',
  piqiModel: { name: null, mnemonic: null, version: null },
  source: { name: 'Learn PIQI', mnemonic: 'LEARN.PIQI' },
  parameters: [],
  ...sam
});

export const sams = [
  defineSam({
    mnemonic: 'Attr_IsPopulated',
    name: 'Attribute is populated',
    failName: 'Attribute is not populated',
    description: 'Determines if an attribute has content.',
    inputType: 'Simple_Attribute',
    hdqtDimensionMnemonic: 'Availability.Unpopulated',
    run: (value) => {
      const pass = value !== undefined && value !== null && Object.keys(value).length > 0;
      return { pass, message: pass ? 'Attribute is populated.' : 'Attribute is missing or empty.' };
    }
  }),
  defineSam({
    mnemonic: 'Concept_HasCodingInSystem',
    name: 'Concept has a coding from the required code system',
    failName: 'Concept has no coding from the required code system',
    description: 'Determines if a codeable concept has at least one coding with a code in the given code system.',
    inputType: 'Codeable_Concept_Attribute',
    parameters: [{ name: 'system', type: 'Code_System_Identifier' }],
    hdqtDimensionMnemonic: 'Conformance.Incompatible',
    run: (value, params) => {
      const coding = (value?.codings ?? []).find((c) => c.system === params.system && c.code);
      return {
        pass: !!coding,
        message: coding
          ? `Found ${params.system} code ${coding.code}.`
          : `No ${params.system} coding with a code was found.`
      };
    }
  }),
  defineSam({
    mnemonic: 'Concept_IsValidMember',
    name: 'Concept is a valid member',
    failName: 'Concept is not a valid member',
    description: 'Determines if a codeable concept has a coding that is a member of the allowed codes for a code system.',
    inputType: 'Codeable_Concept_Attribute',
    parameters: [
      { name: 'system', type: 'Code_System_Identifier' },
      { name: 'codes', type: 'Simple_Text_Parameter' }
    ],
    hdqtDimensionMnemonic: 'Conformance.InvalidMember',
    executionTypeMnemonic: 'Value_Set_Code',
    run: (value, params) => {
      const coding = (value?.codings ?? []).find((c) => c.system === params.system && c.code);
      const pass = !!coding && params.codes.includes(coding.code);
      return {
        pass,
        message: pass
          ? `${params.system} ${coding.code} is an expected code.`
          : `${params.system} code ${coding?.code ?? '(none)'} is not in [${params.codes.join(', ')}].`
      };
    }
  }),
  defineSam({
    mnemonic: 'RangeValue_IsValid',
    name: 'Range is valid',
    failName: 'Range is not valid',
    description: 'Determines if a range has numeric low and high values and the low value is below the high value.',
    inputType: 'Range_Value',
    hdqtDimensionMnemonic: 'Accuracy.InvalidValue',
    run: (value) => {
      const low = Number(value?.lowValue);
      const high = Number(value?.highValue);
      const pass =
        value?.lowValue !== undefined && value?.highValue !== undefined &&
        Number.isFinite(low) && Number.isFinite(high) && low < high;
      return {
        pass,
        message: pass
          ? `Range is ${low} to ${high}.`
          : 'Range needs numeric lowValue and highValue, with lowValue < highValue.'
      };
    }
  }),
  defineSam({
    mnemonic: 'ObservationValue_IsNumeric',
    name: 'Result value is numeric',
    failName: 'Result value is not numeric',
    description: 'Determines if an observation value has a numeric number component.',
    inputType: 'Observation_Value',
    prerequisiteSamMnemonic: 'Attr_IsPopulated',
    hdqtDimensionMnemonic: 'Accuracy.InvalidValue',
    run: (value) => {
      const text = value?.number;
      const pass = typeof text === 'string' && text.trim() !== '' && Number.isFinite(Number(text));
      return {
        pass,
        message: pass ? `Result value ${text} is numeric.` : `Result value ${text ?? '(missing)'} is not numeric.`
      };
    }
  }),
  defineSam({
    mnemonic: 'Attr_IsDate',
    name: 'Attribute is a date',
    failName: 'Attribute is not a date',
    description: 'Determines if a simple attribute is a valid ISO 8601 date or datetime.',
    inputType: 'Simple_Attribute',
    prerequisiteSamMnemonic: 'Attr_IsPopulated',
    hdqtDimensionMnemonic: 'Accuracy.InvalidValue',
    run: (value) => {
      const m = /^(\d{4})-(\d{2})-(\d{2})(T[\d:.]+(Z|[+-]\d{2}:\d{2})?)?$/.exec(value ?? '');
      const d = m && new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
      const pass = !!m && d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3] && !isNaN(Date.parse(value));
      return {
        pass,
        message: pass ? `${value} is a valid date.` : `${value ?? '(missing)'} is not a valid ISO 8601 date.`
      };
    }
  })
];
