import { useState } from 'react';
import { Icon } from '../Icon';
import '../patterns.css';
export function CommandBar({ thumb = false }: { thumb?: boolean } = {}) {
  const [open, set] = useState(thumb);
  const [msg, report] = useState('');
  function run(x: string) {
    report(x + ' 선택');
    set(false);
  }
  return (
    <div className="ws-pattern wn-command-bar-sample">
      <nav>
        <button className="primary" onClick={() => run('새 항목')}>
          <Icon name="add" size={20} /> 새 항목
        </button>
        <button onClick={() => run('저장')}>저장</button>
        <button aria-expanded={open} onClick={() => set(!open)}>
          <Icon name="more_horiz" size={20} /> 더보기
        </button>
      </nav>
      {open && (
        <div className="rail">
          <button onClick={() => run('복제')}>복제</button>
          <button onClick={() => run('내보내기')}>내보내기</button>
        </div>
      )}
      <output>{msg}</output>
    </div>
  );
}
export { CommandBar as Demo };
