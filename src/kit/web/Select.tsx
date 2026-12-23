import '../patterns.css';
export function Select({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  return (
    <div className="ws-pattern ww-select-sample" onChange={onChange}>
      <label>
        문의 분류
        <select className="ws-select">
          <option>게임</option>
          <option>학습 앱</option>
          <option>기타</option>
        </select>
      </label>
    </div>
  );
}
export { Select as Demo };
