// The Rubric assigns weighted criteria to SAMs. Score = earned weight / total weight.
export const rubric = {
  id: 'simple-lab-observation-rubric',
  title: 'Simple Lab Observation Rubric',
  criteria: [
    { id: 'c1', sam: 'sam-resource-type', weight: 1, label: 'Correct resource type' },
    { id: 'c2', sam: 'sam-loinc-present', weight: 2, label: 'LOINC coding present' },
    { id: 'c3', sam: 'sam-loinc-valid', weight: 2, label: 'LOINC code is expected' },
    { id: 'c4', sam: 'sam-range-present', weight: 2, label: 'Reference range present' },
    { id: 'c5', sam: 'sam-range-complete', weight: 1, label: 'Reference range complete' }
  ]
};
