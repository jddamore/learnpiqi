import React, { useState } from 'react';
import JsonView from './components/JsonView.jsx';
import { sampleObservation } from './data/sampleObservation.js';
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

  const score = output?.measureReport.group[0].measureScore.value;

  return (
    <div className="app">
      <header>
        <h1>Learn PIQI</h1>
        <p>Patient Information Quality Improvement: edit the FHIR Lab Observation, then run the assessment.</p>
      </header>

      <div className="grid">
        <section>
          <h2>1. Source data (FHIR Observation)</h2>
          <textarea value={text} onChange={(e) => onEdit(e.target.value)} spellCheck={false} />
          {parseError ? <div className="error">Invalid JSON: {parseError}</div> : <div className="ok">Valid JSON</div>}
          <button onClick={run} disabled={!!parseError}>▶ Run assessment</button>
          <button className="secondary" onClick={() => onEdit(pretty(sampleObservation))}>Reset</button>
        </section>

        <section>
          <h2>2. PIQI payload (mapped from FHIR)</h2>
          {payload ? <JsonView value={payload} /> : <div className="error">Fix the JSON to see the payload.</div>}
        </section>
      </div>

      <div className="grid">
        <section>
          <h2>3. Model (PIQI logical model)</h2>
          <JsonView value={model} />
        </section>
        <section>
          <h2>4. Rubric</h2>
          <JsonView value={rubric} />
        </section>
      </div>

      <h2>5. SAMs (JavaScript)</h2>
      <div className="sams">
        {sams.map((s) => {
          const rs = output?.results.filter((x) => x.sam?.id === s.id) ?? [];
          const status = rs.length ? (rs.every((x) => x.pass) ? 'pass' : 'fail') : '';
          return (
            <div key={s.id} className={`sam ${status}`}>
              <h3>{s.title} <small>{s.id}</small> {status && <span className="badge">{status === 'pass' ? 'PASS' : 'FAIL'}</span>}</h3>
              <pre className="code">{s.run.toString()}</pre>
            </div>
          );
        })}
      </div>

      {output && (
        <>
          <h2>6. Results</h2>
          <div className="score">Score: {(score * 100).toFixed(0)}%</div>
          <div className="grid">
            <div>
              <h3>MeasureReport (score)</h3>
              <JsonView value={output.measureReport} />
            </div>
            <div>
              <h3>OperationOutcome (detail log)</h3>
              <JsonView value={output.operationOutcome} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
