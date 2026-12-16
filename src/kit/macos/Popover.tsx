import { useState } from 'react';
import { useOverlay } from '../a11y';
import '../patterns.css';
import './Popover.css';
export function Popover({ thumb = false }: { thumb?: boolean } = {}) {
  const [open, set] = useState(thumb);
  const [tag, choose] = useState('');
  const overlay = useOverlay<HTMLElement>(open, () => set(false));
  return (
    <div className="ws-pattern wx-popover-sample">
      <div>
        <button aria-expanded={open} onClick={() => set(!open)}>
          태그 추가
        </button>
        {open && (
          <article {...overlay} className="row">
            {['필수', '복습', '시험'].map((x) => (
              <button
                key={x}
                onClick={() => {
                  choose(x);
                  set(false);
                }}
              >
                {x}
              </button>
            ))}
          </article>
        )}
      </div>
      <output>{tag}</output>
    </div>
  );
}
export { Popover as Demo };
