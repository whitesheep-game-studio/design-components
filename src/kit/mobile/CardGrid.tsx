import { useState } from 'react';
import '../patterns.css';
import './CardGrid.css';
export function CardGrid() {
  const [n, set] = useState(-1);
  return (
    <div className="ws-pattern wm-card-grid-sample">
      {['山산', '川내', '水물', '火불'].map(([x, y], i) => (
        <button key={x} aria-pressed={i === n} onClick={() => set(n === i ? -1 : i)}>
          {i === n ? y : x}
        </button>
      ))}
    </div>
  );
}
export { CardGrid as Demo };
