import { useState, useId } from 'react';
import '../patterns.css';
export function Tooltip({ thumb = false }: { thumb?: boolean } = {}) {
  const id = useId();
  const [open, set] = useState(thumb);
  return (
    <div className="ws-pattern ww-tooltip-sample">
      <button
        aria-describedby={id}
        onFocus={() => set(true)}
        onMouseEnter={() => set(true)}
        onBlur={() => set(false)}
        onMouseLeave={() => set(false)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') set(false);
        }}
      >
        베타 버전 ⓘ
      </button>
      {open && (
        <div className="toast" role="tooltip" id={id}>
          출시 전 기능을 체험하는 버전입니다.
        </div>
      )}
    </div>
  );
}
export { Tooltip as Demo };
