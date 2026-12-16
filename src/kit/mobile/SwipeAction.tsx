import { useState, useRef } from 'react';
import '../patterns.css';
export function SwipeAction({ thumb = false }: { thumb?: boolean } = {}) {
  const start = useRef(0);
  const [open, set] = useState(thumb);
  const [removed, remove] = useState(false);
  return (
    <div className="ws-pattern wm-swipe-action-sample">
      {removed ? (
        <button onClick={() => remove(false)}>삭제 취소</button>
      ) : (
        <article
          className="row"
          style={{ touchAction: 'pan-y' }}
          onPointerDown={(e) => {
            if ((e.target as Element).closest('button')) return;
            start.current = e.clientX;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerUp={(e) => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
            if (Math.abs(start.current - e.clientX) > 48) set(start.current > e.clientX);
          }}
        >
          海 바다 해
          <button aria-expanded={open} onClick={() => set(!open)}>
            더보기
          </button>
          {open && <button onClick={() => remove(true)}>삭제</button>}
        </article>
      )}
    </div>
  );
}
export { SwipeAction as Demo };
