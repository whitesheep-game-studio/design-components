import { useState } from 'react';
import '../patterns.css';
export function TextField({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [v, set] = useState('오늘의 한자');
  return (
    <div className="ws-pattern wm-text-field-sample" onChange={onChange}>
      <label>
        단어장 이름
        <input maxLength={20} value={v} onChange={(e) => set(e.target.value)} />
      </label>
      <output>{20 - v.length}자 남음</output>
    </div>
  );
}
export { TextField as Demo };
