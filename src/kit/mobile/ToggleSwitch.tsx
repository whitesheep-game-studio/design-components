import { useState } from 'react';
import '../patterns.css';
export function ToggleSwitch() {
  const [on, set] = useState(true);
  return (
    <div className="ws-pattern wm-toggle-switch-sample">
      <article className="row">
        학습 알림
        <button role="switch" aria-checked={on} onClick={() => set(!on)}>
          {on ? '켜짐 ●' : '○ 꺼짐'}
        </button>
      </article>
    </div>
  );
}
export { ToggleSwitch as Demo };
