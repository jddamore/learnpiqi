import React, { useState } from 'react';
import JsonView from './components/JsonView.jsx';
import { sampleObservation, noLoincObservation, noDateOrRangeObservation } from './data/sampleObservation.js';
import { model } from './piqi/model.js';
import { rubric } from './piqi/rubric.js';
import { sams } from './piqi/sams.js';
import { runAssessment } from './piqi/engine.js';
import { observationToPiqi } from './piqi/mapper.js';

const pretty = (o) => JSON.stringify(o, null, 2);

export default function App() {
  const [text, setText] = useState(pretty(sampleObservation));
  const [parsed, setParsed] = useState(sampleObservation);
  const [parseError, setParseError] = useState(null);
  const [output, setOutput] = useState(null);

  const onEdit = (value) => {
    setText(value);
    try {
      setParsed(JSON.parse(value));
      setParseError(null);
    } catch (e) {
      setParseError(e.message);
    }
  };

  const run = () => {
    if (parseError) return;
    setOutput(runAssessment(payload, rubric, sams));
  };

  const payload = parseError ? null : observationToPiqi(parsed);

  const runExample = (example) => {
    setText(pretty(example));
    setParsed(example);
    setParseError(null);
    setOutput(runAssessment(observationToPiqi(example), rubric, sams));
  };

  const score = output?.measureReport.group[0].measureScore.value;

  return (
    <div className="app">
      <header>
        <h1>Learn PIQI (Patient Information Quality Improvement)</h1>
        <p>This is a website that runs a simplified PIQI analysis on a glucose result. It's an illustrative example of the steps of PIQI: 
          <ol>
            <li>
              FHIR (or other) data is transformed into a temporary PIQI payload.
            </li>
            <li>
              The PIQI payload is assessed against a rubric which calls individual Simple Assessment Modules (SAMs).
              <ul>
                <li>There are 10 rules in the rubric with equal weight (so each missing rule deducts 10%)</li>
                <li>The 10 rules reference 6 SAMs (written in JavaScript) shown at the bottom of the page</li>
              </ul>
            </li>
            <li>
              Each SAM is classified by the Healthcare Data Quality Taxonomy (HDQT) and passes or fails. Stratification by HDQT dimension helps identify specific areas of data quality concern.
            </li>
            <li>
              The results include a score (shown with FHIR MeasureReport) and a detailed error log (shown with FHIR OperationOutcome).
            </li>
          </ol>
        </p>
        <p>
          While you can change the FHIR input, this is just an illustrative engine and only works for Glucose FHIR Observations. Click and edit to learn PIQI! 
        </p>
      </header>

      <div className="grid">
        <section>
          <h2><span className="io-input">INPUT:</span> Source data (Editable FHIR Glucose Observation)</h2>
          <textarea value={text} onChange={(e) => onEdit(e.target.value)} spellCheck={false} />
          {parseError ? <div className="error">Invalid JSON: {parseError}</div> : <div className="ok">Valid JSON</div>}
          <button className="secondary" onClick={() => { onEdit(pretty(sampleObservation)); setOutput(null); }}>Reset (Clear Results, Reload Passing Sample)</button>
          <button onClick={run} disabled={!!parseError}>▶ Run assessment</button>
          <div>
            <button className="danger" onClick={() => runExample(noLoincObservation)}>✖ Run example: local code, no LOINC</button>
            <button className="danger" onClick={() => runExample(noDateOrRangeObservation)}>✖ Run example: no date or reference range</button>
          </div>
        </section>

        <section>
          <h2><span className="io-input">OUTPUT:</span> PIQI Scoring and Log</h2>
          {output ? (
            <>
              <div className="score">Score: {(score * 100).toFixed(0)}%</div>
              <h3>MeasureReport (score)</h3>
              <JsonView value={output.measureReport} />
              <h3>OperationOutcome (detailed error log)</h3>
              <JsonView value={output.operationOutcome} />
            </>
          ) : (
            <div className="placeholder">Click “Run assessment” to see the score and detail log.</div>
          )}
        </section>
      </div>

      <h2>1. PIQI payload mapped from FHIR (Note fields not used by Rubric are omitted).</h2>
      {payload ? <JsonView value={payload} /> : <div className="error">Fix the JSON to see the payload.</div>}

      <div className="grid">
        <section>
          <h2>2. Model (PIQI Model Definition)</h2>
          <JsonView value={model} />
        </section>
        <section>
          <h2>3. Rubric</h2>
          <JsonView value={rubric} />
        </section>
      </div>

      <h2>6. SAMs (JavaScript)</h2>
      <div className="sams">
        {sams.map((s) => {
          const rs = output?.results.filter((x) => x.sam?.mnemonic === s.mnemonic) ?? [];
          const status = rs.length ? (rs.every((x) => x.pass) ? 'pass' : 'fail') : '';
          return (
            <div key={s.mnemonic} className={`sam ${status}`}>
              <h3>{s.name} <small>{s.mnemonic}</small> {status && <span className="badge">{status === 'pass' ? 'PASS' : 'FAIL'}</span>}</h3>
              <div className="tags">
                <span className="tag hdqt" title="Healthcare Data Quality Taxonomy dimension">HDQT: {s.hdqtDimensionMnemonic}</span>
                <span className="tag">{s.inputType}</span>
                <span className="tag">{s.executionTypeMnemonic}</span>
                {s.prerequisiteSamMnemonic && <span className="tag">prereq: {s.prerequisiteSamMnemonic}</span>}
              </div>
              <p className="desc">{s.description}</p>
              <pre className="code">{s.run.toString()}</pre>
            </div>
          );
        })}
      </div>
    </div>
  );
}
