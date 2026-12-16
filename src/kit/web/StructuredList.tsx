import '../patterns.css';
import './StructuredList.css';
export function StructuredList() {
  return (
    <div className="ws-pattern ww-structured-list-sample">
      <dl>
        {[
          ['서비스', '칸지결'],
          ['분류', '교육'],
          ['지원 환경', 'Android · iOS'],
        ].map(([k, v]) => (
          <div className="row" key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
export { StructuredList as Demo };
