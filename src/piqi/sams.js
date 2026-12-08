// SAMs (Simple Assessment Modules): small JavaScript functions that each test one thing.
// Signature: (resource, model) => { pass: boolean, message: string, location?: string }
// The source of each function is shown on-screen, so keep them short and readable.

export const sams = [
  {
    id: 'sam-resource-type',
    title: 'Resource is the expected type',
    run: (resource, model) => {
      const pass = resource?.resourceType === model.resourceType;
      return {
        pass,
        location: 'resourceType',
        message: pass
          ? `resourceType is ${model.resourceType}.`
          : `Expected resourceType ${model.resourceType} but found ${resource?.resourceType ?? 'nothing'}.`
      };
    }
  },
  {
    id: 'sam-loinc-present',
    title: 'Has a LOINC coding',
    run: (resource, model) => {
      const codings = resource?.code?.coding ?? [];
      const loinc = codings.find((c) => c.system === model.codeSystem && c.code);
      return {
        pass: !!loinc,
        location: 'code.coding',
        message: loinc
          ? `Found LOINC code ${loinc.code}.`
          : `No coding with system ${model.codeSystem} and a code was found.`
      };
    }
  },
  {
    id: 'sam-loinc-valid',
    title: 'LOINC code is one of the expected codes',
    run: (resource, model) => {
      const codings = resource?.code?.coding ?? [];
      const loinc = codings.find((c) => c.system === model.codeSystem && c.code);
      const pass = !!loinc && model.allowedLoincCodes.includes(loinc.code);
      return {
        pass,
        location: 'code.coding.code',
        message: pass
          ? `LOINC ${loinc.code} is allowed by the model.`
          : `LOINC code ${loinc?.code ?? '(none)'} is not in [${model.allowedLoincCodes.join(', ')}].`
      };
    }
  },
  {
    id: 'sam-range-present',
    title: 'Has a reference range',
    run: (resource) => {
      const pass = Array.isArray(resource?.referenceRange) && resource.referenceRange.length > 0;
      return {
        pass,
        location: 'referenceRange',
        message: pass ? 'referenceRange is present.' : 'referenceRange is missing or empty.'
      };
    }
  },
  {
    id: 'sam-range-complete',
    title: 'Reference range has numeric low and high',
    run: (resource) => {
      const range = resource?.referenceRange?.[0];
      const pass = typeof range?.low?.value === 'number' && typeof range?.high?.value === 'number';
      return {
        pass,
        location: 'referenceRange[0]',
        message: pass
          ? `Range is ${range.low.value} to ${range.high.value}.`
          : 'referenceRange[0] needs numeric low.value and high.value.'
      };
    }
  }
];
