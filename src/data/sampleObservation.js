// Starting FHIR Lab Observation. Edit it in the UI to see the scores change.
export const sampleObservation = {
  resourceType: 'Observation',
  id: 'example-glucose',
  status: 'final',
  category: [
    {
      coding: [
        {
          system: 'http://terminology.hl7.org/CodeSystem/observation-category',
          code: 'laboratory'
        }
      ]
    }
  ],
  code: {
    coding: [
      {
        system: 'http://loinc.org',
        code: '2339-0',
        display: 'Glucose [Mass/volume] in Blood'
      }
    ]
  },
  subject: { reference: 'Patient/example' },
  effectiveDateTime: '2024-05-01T08:30:00Z',
  valueQuantity: {
    value: 95,
    unit: 'mg/dL',
    system: 'http://unitsofmeasure.org',
    code: 'mg/dL'
  },
  referenceRange: [
    {
      low: { value: 70, unit: 'mg/dL', system: 'http://unitsofmeasure.org', code: 'mg/dL' },
      high: { value: 99, unit: 'mg/dL', system: 'http://unitsofmeasure.org', code: 'mg/dL' }
    }
  ]
};

// Failing example 1: a local code with no LOINC coding.
export const noLoincObservation = {
  ...sampleObservation,
  id: 'example-local-code',
  code: {
    coding: [
      {
        system: 'http://example.org/lab/local-codes',
        code: 'GLU-01',
        display: 'Glucose (local lab code)'
      }
    ]
  }
};

// Failing example 2: no effective date and no reference range.
const { effectiveDateTime, referenceRange, ...rest } = sampleObservation;
export const noDateOrRangeObservation = {
  ...rest,
  id: 'example-no-date-or-range'
};


