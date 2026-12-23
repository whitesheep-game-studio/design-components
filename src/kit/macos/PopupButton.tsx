import { useState } from 'react';
import '../patterns.css';
export function PopupButton({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [order, set] = useState('가나다순');
  return (
    <div className="ws-pattern wx-popup-button-sample" onChange={onChange}>
      <label>
        정렬
        <select className="ws-select" onChange={(e) => set(e.target.value)}>
          <option>가나다순</option>
          <option>역순</option>
        </select>
      </label>
      {['나무', '물', '불']
        .sort((a, b) => a.localeCompare(b, 'ko') * (order === '역순' ? -1 : 1))
        .map((x) => (
          <article key={x}>{x}</article>
        ))}
    </div>
  );
}
export { PopupButton as Demo };
