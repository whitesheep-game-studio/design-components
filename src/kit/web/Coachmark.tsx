import { useState } from 'react';
import '../patterns.css';
export function Coachmark() {
  const [n, set] = useState(0);
  return (
    <div className="ws-pattern ww-coachmark-sample">
      <header>
        <strong>WhiteSheep</strong>
        <span>소식　도움말</span>
      </header>
      {n < 2 && (
        <div className="toast" role="status">
          {n ? '도움말에서 자주 묻는 질문을 보세요.' : '소식에서 새 게임을 확인하세요.'}
        </div>
      )}
      <button onClick={() => set((n + 1) % 3)}>{['다음', '마침', '다시 보기'][n]}</button>
    </div>
  );
}
export { Coachmark as Demo };
