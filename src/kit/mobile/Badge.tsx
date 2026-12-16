import { useState } from 'react';
import '../patterns.css';
export function Badge() {
  const [n, set] = useState(3);
  return (
    <div className="ws-pattern wm-badge-sample">
      <button onClick={() => set(n ? n - 1 : 3)}>학습 알림 {n ? <mark>● {n}</mark> : '다시 받기'}</button>
    </div>
  );
}
export { Badge as Demo };
