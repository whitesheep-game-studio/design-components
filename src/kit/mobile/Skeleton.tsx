import { useState } from 'react';
import '../patterns.css';
import './Skeleton.css';
export function Skeleton() {
  const [busy, set] = useState(true);
  return (
    <div className="ws-pattern wm-skeleton-sample">
      <article aria-busy={busy}>{busy ? <div aria-label="불러오는 중" /> : '山　산 산'}</article>
      <button onClick={() => set(!busy)}>{busy ? '불러오기 완료' : '다시 로드'}</button>
    </div>
  );
}
export { Skeleton as Demo };
