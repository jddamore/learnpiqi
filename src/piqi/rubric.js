// The Rubric assigns weighted criteria. Each criterion applies one SAM to one model attribute
// (identified by PIQI mnemonic) with optional params. Score = earned weight / total weight.
export const rubric = {
  id: 'simple-lab-observation-rubric',
  title: 'Simple Lab Observation Rubric',
  dataClass: 'LAB',
  criteria: [
    { id: 'c1', mnemonic: 'LAB_TEST', sam: 'sam-populated', weight: 1, label: 'Lab test present' },
    {
      id: 'c2', mnemonic: 'LAB_TEST', sam: 'sam-has-coding-system', weight: 2, label: 'Lab test has a LOINC code',
      params: { system: 'LOINC' }
    },
    {
      id: 'c3', mnemonic: 'LAB_TEST', sam: 'sam-code-in-list', weight: 2, label: 'LOINC code is expected (glucose)',
      params: { system: 'LOINC', codes: ['2339-0', '2345-7', '15074-8'] }
    },
    { id: 'c4', mnemonic: 'LAB_REFRNG', sam: 'sam-populated', weight: 2, label: 'Reference range present' },
    { id: 'c5', mnemonic: 'LAB_REFRNG', sam: 'sam-range-numeric', weight: 1, label: 'Reference range is valid' }
  ]
};
