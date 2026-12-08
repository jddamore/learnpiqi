// SAMs (Simple Assessment Modules): small JavaScript functions that each test one thing.
// Signature: (value, params) => { pass: boolean, message: string }
//   value  = the PIQI attribute value under test (e.g. the LAB_TEST codeable concept)
//   params = parameters supplied by the rubric criterion
// The source of each function is shown on-screen, so keep them short and readable.

export const sams = [
  {
    id: 'sam-populated',
    title: 'Attribute is populated',
    run: (value) => {
      const pass = value !== undefined && value !== null && Object.keys(value).length > 0;
      return { pass, message: pass ? 'Attribute is populated.' : 'Attribute is missing or empty.' };
    }
  },
  {
    id: 'sam-has-coding-system',
    title: 'Has a coding from the required code system',
    run: (value, params) => {
      const coding = (value?.codings ?? []).find((c) => c.system === params.system && c.code);
      return {
        pass: !!coding,
        message: coding
          ? `Found ${params.system} code ${coding.code}.`
          : `No ${params.system} coding with a code was found.`
      };
    }
  },
  {
    id: 'sam-code-in-list',
    title: 'Code is in the allowed list',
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
  },
  {
    id: 'sam-range-numeric',
    title: 'Range has numeric low and high, low < high',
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
  }
];
