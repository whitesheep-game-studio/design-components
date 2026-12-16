import { useState } from 'react';
import '../patterns.css';
export function ResizablePane({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [n, set] = useState(35);
  return (
    <div className="ws-pattern wn-resizable-pane-sample" onChange={onChange}>
      <label>
        탐색 창 너비
        <input type="range" min={20} max={75} value={n} onChange={(e) => set(+e.target.value)} />
        {n}%
      </label>
      <div style={{ display: 'grid', gridTemplateColumns: n + '% 1fr' }}>
        <div className="rail">단어장</div>
        <article>山 산 산</article>
      </div>
    </div>
  );
}
export { ResizablePane as Demo };
