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
    <div className="ws-pattern wn-menu-bar-sample">
      <header
        onKeyDown={(e) => {
          if (e.ctrlKey && e.key.toLowerCase() === 's') {
            e.preventDefault();
            save();
          }
          if (e.altKey && e.key.toLowerCase() === 'f') {
            e.preventDefault();
            set(!open);
          }
        }}
      >
        <strong>칸지결 Studio</strong>
        <button aria-expanded={open} onClick={() => set(!open)}>
          파일 (F)
        </button>
        {open && <button onClick={save}>저장　Ctrl+S</button>}
      </header>
      <output>{msg}</output>
    </div>
  );
}
export { MenuBar as Demo };
