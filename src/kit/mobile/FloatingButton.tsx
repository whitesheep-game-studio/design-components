import { useState } from 'react';
import { Icon } from '../Icon';
import '../patterns.css';
import './FloatingButton.css';
export function FloatingButton() {
  const [count, setCount] = useState(2);
  return (
    <div className="ws-pattern wm-floating-button-sample">
      <h3>내 단어장</h3>
      {Array.from({ length: count }, (_, i) => (
        <article key={i}>단어장 {i + 1}</article>
      ))}
      <button aria-label="단어장 추가" className="primary" onClick={() => setCount(count + 1)}>
        <Icon name="add" size={24} />
      </button>
    </div>
  );
}
export { FloatingButton as Demo };
