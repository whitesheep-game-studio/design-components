import { useState } from 'react';
import '../patterns.css';
export function Timeline() {
  const [n, set] = useState(1);
  return (
    <div className="ws-pattern wm-timeline-sample">
      {['한자 익히기', '퀴즈', '오답 복습'].map((x, i) => (
        <div key={x} aria-current={i === n ? 'step' : undefined}>
          {i < n ? '✓' : i === n ? '●' : '○'}　{x}
        </div>
      ))}
      <button onClick={() => set((n + 1) % 3)}>{n === 2 ? '처음으로' : '다음 단계'}</button>
    </div>
  );
}
export { Timeline as Demo };
