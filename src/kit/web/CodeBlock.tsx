import { useState } from 'react';
import '../patterns.css';
export function CodeBlock() {
  const code = 'npm install\nnpm run dev';
  const [msg, set] = useState('');
  return (
    <div className="ws-pattern ww-code-block-sample">
      <pre className="toast">
        <code>{code}</code>
      </pre>
      <button
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(code);
            set('복사했습니다.');
          } catch {
            set('코드를 직접 선택해 주세요.');
          }
        }}
      >
        코드 복사
      </button>
      <output>{msg}</output>
    </div>
  );
}
export { CodeBlock as Demo };
