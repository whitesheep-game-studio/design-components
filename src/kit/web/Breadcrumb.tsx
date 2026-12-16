import { useState } from 'react';
import '../patterns.css';
export function Breadcrumb() {
  const [n, set] = useState(3);
  return (
    <div className="ws-pattern ww-breadcrumb-sample">
      <nav aria-label="현재 경로">
        {['홈', '게임', '칸지결'].slice(0, n).map((x, i) =>
          i === n - 1 ? (
            <strong aria-current="page" key={x}>
              {x}
            </strong>
          ) : (
            <span key={x}>
              <button onClick={() => set(i + 1)}>{x}</button> /{' '}
            </span>
          ),
        )}
      </nav>
      <button onClick={() => set(3)}>칸지결로 이동</button>
    </div>
  );
}
export { Breadcrumb as Demo };
