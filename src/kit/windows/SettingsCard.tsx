import { useState } from 'react';
import '../patterns.css';
export function SettingsCard({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [on, set] = useState(true);
  return (
    <div className="ws-pattern wn-settings-card-sample" onChange={onChange}>
      <article>
        <label>
          <input type="checkbox" checked={on} onChange={() => set(!on)} />
          자동 저장
        </label>
        <p>{on ? '1분마다 변경 사항을 저장합니다.' : '직접 저장할 때만 반영합니다.'}</p>
      </article>
    </div>
  );
}
export { SettingsCard as Demo };
