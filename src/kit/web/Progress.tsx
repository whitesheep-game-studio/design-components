import { useState } from 'react';
import '../patterns.css';
export function Progress() {
  const [n, set] = useState(0);
  return (
    <div className="ws-pattern ww-progress-sample">
      <progress aria-label="자료 준비" value={n || undefined} max={100} />
      <output>{n ? n + '%' : '자료 준비 중…'}</output>
      <button onClick={() => set((n + 25) % 125)}>{n === 100 ? '초기화' : '다음 단계'}</button>
    </div>
  );
}
export { Progress as Demo };
