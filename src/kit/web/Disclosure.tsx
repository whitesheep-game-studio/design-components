import '../patterns.css';
export function Disclosure({ thumb = false }: { thumb?: boolean } = {}) {
  return (
    <div className="ws-pattern ww-disclosure-sample">
      <details open={thumb}>
        <summary>지원하는 언어</summary>한국어 · 日本語 · English
      </details>
    </div>
  );
}
export { Disclosure as Demo };
