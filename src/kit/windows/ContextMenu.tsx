import { useState } from 'react';
import { useOverlay } from '../a11y';
import '../patterns.css';
export function ContextMenu({ thumb = false }: { thumb?: boolean } = {}) {
  const [open, set] = useState(thumb);
  const [msg, report] = useState('');
  const overlay = useOverlay<HTMLElement>(open, () => set(false));
  return (
    <div className="ws-pattern wn-context-menu-sample">
      <button
        onContextMenu={(e) => {
          e.preventDefault();
          set(true);
        }}
        onClick={() => set(true)}
      >
        山 · 산 산　⋯
      </button>
      {open && (
        <article className="rail" {...overlay}>
          {['복사', '이름 변경', '삭제'].map((x) => (
            <button
              key={x}
              onClick={() => {
                report(x + ' 선택');
                set(false);
              }}
            >
              {x}
            </button>
          ))}
        </article>
      )}
      <output>{msg}</output>
    </div>
  );
}
export { ContextMenu as Demo };
