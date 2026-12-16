import { useState } from 'react';
import '../patterns.css';
export function HelpPanel({
  thumb = false,
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [open, set] = useState(thumb);
  return (
    <div className="ws-pattern ww-help-panel-sample" onChange={onChange}>
      <div className="split">
        <label>
          문의
          <input />
        </label>
        {open && <article>사용 중인 앱 이름과 버전을 적어 주세요.</article>}
      </div>
      <button aria-expanded={open} onClick={() => set(!open)}>
        도움말 {open ? '닫기' : '열기'}
      </button>
    </div>
  );
}
export { HelpPanel as Demo };
