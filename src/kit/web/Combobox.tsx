import { useId } from 'react';
import '../patterns.css';
export function Combobox({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const id = useId();
  return (
    <div className="ws-pattern ww-combobox-sample" onChange={onChange}>
      <label>
        검색어
        <input list={id} placeholder="게임 또는 앱" />
      </label>
      <datalist id={id}>
        {['칸지결', '칸지결 Studio', 'WhiteSheep'].map((x) => (
          <option key={x}>{x}</option>
        ))}
      </datalist>
    </div>
  );
}
export { Combobox as Demo };
