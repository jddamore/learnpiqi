// PIQI Model: a logical model (StructureDefinition) that follows the PIQI Model StructureDefinition rules:
//   - root element = root entity (patient)
//   - each element directly under the root = data class (BackboneElement)
//   - each element under a data class = attribute (0..1, one of the PIQI attribute types)
//   - mnemonics / roles are carried as mappings (identity 'piqi-mnemonic' / 'piqi-role')
//
// Source: PIQI Clinical Model 1.0 (PAT_CLINICAL_V1), PIQI IG 2.0.0-ballot
//   http://hl7.org/xprod/ig/uv/piqi/StructureDefinition/PIQIClinicalModel
// This is a trimmed copy that keeps only the Lab Results (LAB) data class, to keep the exercise small.
// Elements use a compact shape: { path, min, max, type, label, mnemonic, roles?, fhir? }.

const T = 'http://hl7.org/xprod/ig/uv/piqi/StructureDefinition/';
const CC = `${T}PIQICodeableConcept`;
const OV = `${T}PIQIObservationValue`;
const RV = `${T}PIQIRangeValue`;
const R = 'PIQIClinicalModel';
const L = `${R}.labResults`;

export const model = {
  resourceType: 'StructureDefinition',
  id: 'PIQIClinicalModel',
  url: `${T}PIQIClinicalModel`,
  version: '2.0.0-ballot',
  name: 'PIQIClinicalModel',
  title: 'Patient Clinical Model 1.0 (Lab Results subset)',
  identifier: [
    { system: 'http://hl7.org/xprod/ig/uv/piqi/model-mnemonic', value: 'PAT_CLINICAL_V1' }
  ],
  extension: [
    { url: `${T}piqi-model-version`, valuePositiveInt: 1 },
    { url: `${T}piqi-model-type`, valueString: 'Standard base' }
  ],
  kind: 'logical',
  type: `${T}PIQIClinicalModel`,
  baseDefinition: 'http://hl7.org/fhir/StructureDefinition/Base',
  derivation: 'specialization',
  // The PIQI attribute types used below
  attributeTypes: {
    [CC]: { text: 'string', codings: '0..* PIQICoding { code, display, system }' },
    [OV]: { text: 'string', type: 'PIQICodeableConcept', number: 'string', number2: 'string', codings: '0..* PIQICoding' },
    [RV]: { text: 'string', lowValue: 'string', highValue: 'string' }
  },
  differential: {
    element: [
      { path: R, label: 'patient', mnemonic: 'PATIENT' },
      { path: L, min: 0, max: '*', type: 'BackboneElement', label: 'Lab Results', mnemonic: 'LAB', fhir: 'Observation' },
      { path: `${L}.order`, min: 0, max: '1', type: CC, label: 'Order', mnemonic: 'LAB_ORD', fhir: 'DiagnosticReport.code' },
      { path: `${L}.test`, min: 0, max: '1', type: CC, label: 'Lab Test', mnemonic: 'LAB_TEST', roles: ['PRIMARY_CONCEPT'], fhir: 'Observation.code' },
      { path: `${L}.resultUnit`, min: 0, max: '1', type: CC, label: 'Result Unit', mnemonic: 'LAB_RESUOM', roles: ['PRIMARY_UOM'], fhir: 'Quantity.code' },
      { path: `${L}.resultValue`, min: 0, max: '1', type: OV, label: 'Result Value', mnemonic: 'LAB_RESVALUE', roles: ['PRIMARY_VALUE'], fhir: 'Observation.value[x]' },
      { path: `${L}.interpretation`, min: 0, max: '1', type: CC, label: 'Interp', mnemonic: 'LAB_INT', fhir: 'Observation.interpretation' },
      { path: `${L}.specimenType`, min: 0, max: '1', type: CC, label: 'Spec Type', mnemonic: 'LAB_SPECTYPE', fhir: 'Specimen.type' },
      { path: `${L}.resultStatus`, min: 0, max: '1', type: CC, label: 'Result Status', mnemonic: 'LAB_RSTAT', fhir: 'Observation.status' },
      { path: `${L}.performedDateTime`, min: 0, max: '1', type: 'string', label: 'Perf Date', mnemonic: 'LAB_PERFDT', roles: ['EFFECTIVE_DATETIME'], fhir: 'Observation.effective[x]' },
      { path: `${L}.issuedDateTime`, min: 0, max: '1', type: 'string', label: 'Issued Date', mnemonic: 'LAB_RPTISSUEDT', fhir: 'Observation.issued' },
      { path: `${L}.referenceRange`, min: 0, max: '1', type: RV, label: 'Ref Range', mnemonic: 'LAB_REFRNG', fhir: 'Observation.referenceRange' },
      { path: `${L}.performingSite`, min: 0, max: '1', type: CC, label: 'Perf Site', mnemonic: 'LAB_PERFSITE', fhir: 'Observation.performer' },
      { path: `${L}.specimenIdentifier`, min: 0, max: '1', type: 'string', label: 'Specimen ID', mnemonic: 'LAB_SPECID', fhir: 'Specimen.identifier' },
      { path: `${L}.specimenSourceSite`, min: 0, max: '1', type: CC, label: 'Source Site', mnemonic: 'LAB_SPECSITE', fhir: 'Specimen.collection.bodySite' },
      { path: `${L}.specimenCondition`, min: 0, max: '1', type: CC, label: 'Spec Condition', mnemonic: 'LAB_SPECCOND', fhir: 'Specimen.condition' },
      { path: `${L}.specimenCollectionDateTime`, min: 0, max: '1', type: 'string', label: 'Coll Date', mnemonic: 'LAB_SPECCOLLDT', fhir: 'Specimen.collection.collected[x]' },
      { path: `${L}.orderDate`, min: 0, max: '1', type: 'string', label: 'Order Date', mnemonic: 'LAB_ORDDT', fhir: 'ServiceRequest.authoredOn' },
      { path: `${L}.labCategory`, min: 0, max: '1', type: CC, label: 'Category', mnemonic: 'LAB_CATEGORY', fhir: 'Observation.category' },
      { path: `${L}.performerName`, min: 0, max: '1', type: 'string', label: 'Perf Name', mnemonic: 'LAB_PERFORMERNAME', fhir: 'Practitioner.name' },
      { path: `${L}.performerIdentifier`, min: 0, max: '1', type: 'string', label: 'Perf ID', mnemonic: 'LAB_PERFORMERIDENTIFIER', fhir: 'Practitioner.identifier' }
    ]
  }
};

export const LAB_CLASS = 'labResults';

// Payload field name for an attribute, looked up by its PIQI mnemonic.
export function fieldForMnemonic(mnemonic) {
  const el = model.differential.element.find((e) => e.mnemonic === mnemonic);
  return el ? el.path.split('.').pop() : undefined;
}
