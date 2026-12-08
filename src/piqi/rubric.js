// The Rubric assigns weighted criteria. Each criterion applies one SAM (by samMnemonic) to one model
// attribute (identified by PIQI mnemonic) with optional params. Score = earned weight / total weight.
export const rubric = {
  id: 'simple-lab-observation-rubric',
  title: 'Simple Lab Observation Rubric',
  dataClass: 'LAB',
  criteria: [
    { id: 'c1', mnemonic: 'LAB_TEST', samMnemonic: 'Attr_IsPopulated', weight: 1, label: 'Lab test present' },
    {
      id: 'c2', mnemonic: 'LAB_TEST', samMnemonic: 'Concept_HasCodingInSystem', weight: 1, label: 'Lab test has a LOINC code',
      params: { system: 'LOINC' }
    },
    {
      id: 'c3', mnemonic: 'LAB_TEST', samMnemonic: 'Concept_IsValidMember', weight: 1, label: 'LOINC code is expected (glucose)',
      params: { system: 'LOINC', codes: ['2339-0', '2345-7', '15074-8'] }
    },
    { id: 'c4', mnemonic: 'LAB_REFRNG', samMnemonic: 'Attr_IsPopulated', weight: 1, label: 'Reference range present' },
    { id: 'c5', mnemonic: 'LAB_REFRNG', samMnemonic: 'RangeValue_IsValid', weight: 1, label: 'Reference range is valid' },
    { id: 'c6', mnemonic: 'LAB_PERFDT', samMnemonic: 'Attr_IsDate', weight: 1, label: 'Performed date is a valid date' },
    { id: 'c7', mnemonic: 'LAB_RESVALUE', samMnemonic: 'Attr_IsPopulated', weight: 1, label: 'Result value present' },
    { id: 'c8', mnemonic: 'LAB_RESVALUE', samMnemonic: 'ObservationValue_IsNumeric', weight: 1, label: 'Result value is numeric' },
    { id: 'c9', mnemonic: 'LAB_RESUOM', samMnemonic: 'Attr_IsPopulated', weight: 1, label: 'Result unit present' },
    {
      id: 'c10', mnemonic: 'LAB_RESUOM', samMnemonic: 'Concept_HasCodingInSystem', weight: 1, label: 'Result unit is from UCUM',
      params: { system: 'UCUM' }
    }
  ]
};
