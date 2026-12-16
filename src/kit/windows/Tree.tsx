import { useState } from 'react';
import '../patterns.css';
export function Tree({ thumb = false }: { thumb?: boolean } = {}) {
  const [file, set] = useState('');
  return (
    <div className="ws-pattern wn-tree-sample">
      <details open>
        <summary>내 단어장</summary>
        {['초급', '중급'].map((x) => (
          <details key={x} open={thumb}>
            <summary>{x}</summary>
            <button onClick={() => set(x)}>필수 한자.csv</button>
          </details>
        ))}
      </details>
      <output>{file && file + ' / 필수 한자.csv'}</output>
    </div>
  );
}
export { Tree as Demo };
