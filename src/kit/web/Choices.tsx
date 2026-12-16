import { useId } from 'react';
import '../patterns.css';
export function Choices({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const id = useId();
  return (
    <div className="ws-pattern ww-choices-sample" onChange={onChange}>
      <fieldset>
        <legend>관심사</legend>
        {['게임', '앱'].map((x) => (
          <label key={x}>
            <input type="checkbox" value={x} />
            {x}
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend>수신 주기</legend>
        {['매주', '매월'].map((x) => (
          <label key={x}>
            <input type="radio" name={id} value={x} />
            {x}
          </label>
        ))}
      </fieldset>
    </div>
  );
}
export { Choices as Demo };
