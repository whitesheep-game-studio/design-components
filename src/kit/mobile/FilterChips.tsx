import { useState } from 'react';
import '../patterns.css';
export function FilterChips() {
  const [mask, set] = useState(1);
  return (
    <div className="ws-pattern wm-filter-chips-sample">
      <nav>
        {['8급', '7급', '6급'].map((x, i) => (
          <button key={x} aria-pressed={!!(mask & (1 << i))} onClick={() => set(mask ^ (1 << i))}>
            {x}
          </button>
        ))}
      </nav>
      <article>{['山 水', '花 草', '海 風'].filter((_, i) => !mask || mask & (1 << i)).join('　')}</article>
    </div>
  );
}
export { FilterChips as Demo };
