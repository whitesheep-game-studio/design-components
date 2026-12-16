import { useState } from 'react';
import '../patterns.css';
export function StickyAction() {
  const [active, start] = useState(false);
  return (
    <div className="ws-pattern wm-sticky-action-sample">
      <div style={{ overflow: 'auto' }}>
        {[...'山川草木日月火水木金土'].map((x, i) => (
          <article key={i}>
            {i + 1}　{x}
          </article>
        ))}
      </div>
      <button className="primary" onClick={() => start(!active)}>
        {active ? '학습 끝내기' : '학습 시작'}
      </button>
    </div>
  );
}
export { StickyAction as Demo };
