import { useState } from 'react';
import { Icon } from '../Icon';
import '../patterns.css';
export function Toolbar() {
  const [n, set] = useState(2);
  return (
    <div className="ws-pattern wx-toolbar-sample">
      <header>
        <strong>기초 한자</strong>
        <nav>
          <button aria-label="추가" onClick={() => set(n + 1)}>
            <Icon name="add" size={20} />
          </button>
          <button aria-label="제거" disabled={!n} onClick={() => set(n - 1)}>
            <Icon name="remove" size={20} />
          </button>
        </nav>
      </header>
      <output>항목 {n}개</output>
      {Array.from({ length: n }, (_, i) => (
        <article key={i}>항목 {i + 1}</article>
      ))}
    </div>
  );
}
export { Toolbar as Demo };
