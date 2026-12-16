import { useState } from 'react';
import '../patterns.css';
export function Buttons() {
  const [saved, set] = useState(false);
  return (
    <div className="ws-pattern ww-buttons-sample">
      <div className="row">
        <button className="primary" disabled={saved} onClick={() => set(true)}>
          {saved ? '저장됨' : '저장'}
        </button>
        <button onClick={() => set(false)}>초기화</button>
      </div>
    </div>
  );
}
export { Buttons as Demo };
