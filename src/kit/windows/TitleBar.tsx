import { useState } from 'react';
import '../patterns.css';
export function TitleBar() {
  const [mode, set] = useState('normal');
  return (
    <div className="ws-pattern wn-title-bar-sample">
      {mode === 'closed' ? (
        <button onClick={() => set('normal')}>다시 열기</button>
      ) : (
        <article
          style={{
            width: mode === 'max' ? '100%' : '80%',
            margin: 'auto',
            minHeight: mode === 'max' ? 390 : undefined,
          }}
        >
          <header>
            <strong>칸지결 Studio</strong>
            <nav>
              <button aria-label="최소화" onClick={() => set(mode === 'min' ? 'normal' : 'min')}>
                −
              </button>
              <button aria-label="최대화" onClick={() => set(mode === 'max' ? 'normal' : 'max')}>
                □
              </button>
              <button aria-label="닫기" onClick={() => set('closed')}>
                ×
              </button>
            </nav>
          </header>
          {mode !== 'min' && <div className="big">山</div>}
        </article>
      )}
    </div>
  );
}
export { TitleBar as Demo };
