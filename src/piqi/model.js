// The Model describes what a "good" resource looks like (the expectations the SAMs check against).
export const model = {
  id: 'simple-lab-observation-model',
  title: 'Simple Lab Observation Model',
  description: 'A laboratory Observation for blood glucose with a LOINC code and a reference range.',
  resourceType: 'Observation',
  codeSystem: 'http://loinc.org',
  allowedLoincCodes: ['2339-0', '2345-7', '15074-8'], // glucose in blood / serum / plasma variants
  requireReferenceRange: true
};
