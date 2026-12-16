import { useState } from 'react';
import '../patterns.css';
export function Stepper() {
  const [n, set] = useState(10);
  return (
    <div className="ws-pattern wm-stepper-sample">
      <h3>하루 학습량</h3>
      <div className="row">
        <button aria-label="한 자 줄이기" disabled={n === 1} onClick={() => set(n - 1)}>
          −
        </button>
        <output>{n}자</output>
        <button aria-label="한 자 늘리기" disabled={n === 20} onClick={() => set(n + 1)}>
          ＋
        </button>
      </div>
    </div>
  );
}
export { Stepper as Demo };
