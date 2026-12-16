import { useState } from 'react';
import '../patterns.css';
export function DateInput({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [v, set] = useState('2026-12-16');
  return (
    <div className="ws-pattern ww-date-input-sample" onChange={onChange}>
      <label>
        발행일
        <input type="date" value={v} onChange={(e) => set(e.target.value)} />
      </label>
      <output>{v}</output>
    </div>
  );
}
export { DateInput as Demo };
