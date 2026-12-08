// Maps a FHIR Observation into a PIQI payload shaped by the Lab Results data class of the model.
// Field names come from the model (see model.js); FHIR paths follow the model's 'fhir' mappings.

const SYSTEM_MNEMONICS = {
  'http://loinc.org': 'LOINC',
  'http://unitsofmeasure.org': 'UCUM',
  'http://snomed.info/sct': 'SNOMED'
};

const toSystem = (s) => (s ? SYSTEM_MNEMONICS[s] ?? s : undefined);

function concept(cc) {
  if (!cc) return undefined;
  return {
    text: cc.text,
    codings: (cc.coding ?? []).map((c) => ({ code: c.code, display: c.display, system: toSystem(c.system) }))
  };
}

const str = (v) => (v === undefined || v === null ? undefined : String(v));

function clean(o) {
  return Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));
}

export function observationToPiqi(obs) {
  const q = obs?.valueQuantity;
  const range = obs?.referenceRange?.[0];
  const lab = clean({
    test: concept(obs?.code),
    resultValue: q ? { number: str(q.value) } : obs?.valueString ? { text: obs.valueString } : undefined,
    resultUnit: q?.code ? { codings: [{ code: q.code, system: toSystem(q.system) }] } : undefined,
    resultStatus: obs?.status ? { codings: [{ code: obs.status, system: 'FHIR_OBS_STATUS' }] } : undefined,
    performedDateTime: obs?.effectiveDateTime,
    issuedDateTime: obs?.issued,
    labCategory: obs?.category?.[0] ? concept(obs.category[0]) : undefined,
    referenceRange: range
      ? clean({ text: range.text, lowValue: str(range.low?.value), highValue: str(range.high?.value) })
      : undefined
  });
  return { labResults: [lab] };
}
