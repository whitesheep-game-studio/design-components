import { useState } from 'react';
import '../patterns.css';
export function TextInput({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [n, set] = useState(0);
  return (
    <div className="ws-pattern ww-text-input-sample" onChange={onChange}>
      <label>
        제목
        <input placeholder="문의 제목" />
      </label>
      <label>
        내용
        <textarea rows={4} maxLength={200} onChange={(e) => set(e.target.value.length)} />
      </label>
      <output>{n}/200</output>
    </div>
  );
}
export { TextInput as Demo };
