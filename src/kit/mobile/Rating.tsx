import { useState } from 'react';
import '../patterns.css';
export function Rating({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [n, set] = useState(4);
  return (
    <div className="ws-pattern wm-rating-sample" onChange={onChange}>
      <nav>
        {[1, 2, 3, 4, 5].map((i) => (
          <button aria-label={i + '점'} key={i} onClick={() => set(i)}>
            {n >= i ? '★' : '☆'}
          </button>
        ))}
      </nav>
      <output>{n}점</output>
      <label>
        <input type="checkbox" />
        설명이 쉬워요
      </label>
      <label>
        <input type="checkbox" />
        예문이 유용해요
      </label>
    </div>
  );
}
export { Rating as Demo };
