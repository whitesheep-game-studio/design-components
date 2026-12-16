import { useState } from 'react';
import '../patterns.css';
export function EmptyState() {
  const [empty, set] = useState(true);
  return (
    <div className="ws-pattern wm-empty-state-sample">
      <article>{empty ? '저장한 한자가 없어요.' : '山 산 산'}</article>
      <button className="primary" onClick={() => set(!empty)}>
        {empty ? '첫 한자 추가' : '삭제'}
      </button>
    </div>
  );
}
export { EmptyState as Demo };
