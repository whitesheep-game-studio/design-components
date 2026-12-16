import { useId } from 'react';
import '../patterns.css';
export function Contents() {
  const id = useId();
  const items = ['소개', '학습법', '문의'];
  return (
    <div className="ws-pattern ww-contents-sample">
      <nav>
        {items.map((x, i) => (
          <button
            key={x}
            onClick={() => {
              const el = document.getElementById(id + i);
              el?.focus({ preventScroll: true });
              el?.scrollIntoView({ block: 'nearest' });
            }}
          >
            {x}
          </button>
        ))}
      </nav>
      <div style={{ height: 140, overflow: 'auto' }}>
        {items.map((x, i) => (
          <article key={x} style={{ minHeight: 140 }}>
            <h3 id={id + i} tabIndex={-1}>
              {x}
            </h3>
            {
              [
                '혼자서도 즐겁게 배우는 한자',
                '매일 열 글자씩 복습하세요.',
                '앱 정보에서 의견을 보내 주세요.',
              ][i]
            }
          </article>
        ))}
      </div>
    </div>
  );
}
export { Contents as Demo };
