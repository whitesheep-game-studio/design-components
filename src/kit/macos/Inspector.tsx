import { useState } from 'react';
import '../patterns.css';
export function Inspector({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [open, show] = useState(true);
  const [value, set] = useState('산 산');
  return (
    <div className="ws-pattern wx-inspector-sample" onChange={onChange}>
      <header>
        기초 한자
        <button aria-expanded={open} onClick={() => show(!open)}>
          검사기
        </button>
      </header>
      <div className={open ? 'split' : ''}>
        <article>
          <span className="big">山</span>
          {value}
        </article>
        {open && (
          <div className="rail">
            <label>
              훈음
              <input value={value} onChange={(e) => set(e.target.value)} />
            </label>
          </div>
        )}
      </div>
    </div>
  );
}
export { Inspector as Demo };
