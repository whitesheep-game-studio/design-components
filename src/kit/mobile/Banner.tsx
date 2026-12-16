import { useState } from 'react';
import '../patterns.css';
export function Banner() {
  const [open, show] = useState(true);
  return (
    <div className="ws-pattern wm-banner-sample">
      {open ? (
        <article role="status" className="row">
          <mark>안내</mark>오프라인 학습을 사용할 수 있어요.<button onClick={() => show(false)}>닫기</button>
        </article>
      ) : (
        <button onClick={() => show(true)}>다시 보기</button>
      )}
    </div>
  );
}
export { Banner as Demo };
