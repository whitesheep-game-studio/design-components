import { useState } from 'react';
import '../patterns.css';
export function Notice() {
  const [open, show] = useState(true);
  return (
    <div className="ws-pattern ww-notice-sample">
      {open ? (
        <article role="status" className="row">
          <mark>안내</mark>스튜디오 소식이 업데이트되었습니다.
          <button onClick={() => show(false)}>닫기</button>
        </article>
      ) : (
        <button onClick={() => show(true)}>다시 보기</button>
      )}
    </div>
  );
}
export { Notice as Demo };
