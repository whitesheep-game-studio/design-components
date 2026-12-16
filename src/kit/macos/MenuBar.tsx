import { useState } from 'react';
import '../patterns.css';
export function MenuBar({ thumb = false }: { thumb?: boolean } = {}) {
  const [open, set] = useState(thumb);
  const [msg, report] = useState('편집 중');
  function save() {
    set(false);
    report('저장했습니다.');
  }
  return (
    <div className="ws-pattern wx-menu-bar-sample">
      <header
        onKeyDown={(e) => {
          if (e.metaKey && e.key.toLowerCase() === 's') {
            e.preventDefault();
            save();
          }
        }}
      >
        <strong>칸지결 Studio</strong>
        <button aria-expanded={open} onClick={() => set(!open)}>
          파일
        </button>
        {open && <button onClick={save}>저장　⌘S</button>}
      </header>
      <output>{msg}</output>
    </div>
  );
}
export { MenuBar as Demo };
