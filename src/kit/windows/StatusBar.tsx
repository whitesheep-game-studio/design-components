import { useState } from 'react';
import '../patterns.css';
export function StatusBar({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [dirty, set] = useState(true);
  return (
    <div className="ws-pattern wn-status-bar-sample" onChange={onChange}>
      {dirty && (
        <article role="status" className="row">
          저장하지 않은 변경 사항
          <button className="primary" onClick={() => set(false)}>
            저장
          </button>
        </article>
      )}
      <textarea aria-label="편집기" rows={6} defaultValue="山 산 산" onChange={() => set(true)} />
      <footer>
        UTF-8 <output>{dirty ? '수정됨' : '저장됨'}</output>
      </footer>
    </div>
  );
}
export { StatusBar as Demo };
