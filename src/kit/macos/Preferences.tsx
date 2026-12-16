import { useState } from 'react';
import '../patterns.css';
export function Preferences({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [size, set] = useState(32);
  const [bold, toggle] = useState(false);
  return (
    <div className="ws-pattern wx-preferences-sample" onChange={onChange}>
      <article>
        <h3>일반</h3>
        <label>
          글자 크기
          <input type="range" min={18} max={56} value={size} onChange={(e) => set(+e.target.value)} />
          {size}pt
        </label>
        <label>
          <input type="checkbox" checked={bold} onChange={() => toggle(!bold)} />
          굵게
        </label>
      </article>
      <div className="big" style={{ fontSize: size + 'pt', fontWeight: bold ? 700 : 400 }}>
        水
      </div>
    </div>
  );
}
export { Preferences as Demo };
