import React from 'react';

const TOKEN = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false)\b|\bnull\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g;

// Syntax-highlighted, read-only JSON display.
export default function JsonView({ value }) {
  const text = JSON.stringify(value, null, 2) ?? '';
  const parts = [];
  let last = 0;
  let m;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    let cls = 'num';
    if (m[1]) cls = m[2] ? 'key' : 'str';
    else if (m[3]) cls = 'bool';
    else if (m[0] === 'null') cls = 'null';
    if (m[1] && m[2]) {
      parts.push(<span key={m.index} className="key">{m[1]}</span>, m[2]);
    } else {
      parts.push(<span key={m.index} className={cls}>{m[0]}</span>);
    }
    last = m.index + m[0].length;
  }
  parts.push(text.slice(last));
  return <pre className="json">{parts}</pre>;
}
