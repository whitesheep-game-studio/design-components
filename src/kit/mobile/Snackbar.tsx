import { useState } from 'react';
import '../patterns.css';
export function Snackbar({ thumb = false }: { thumb?: boolean } = {}) {
  const [removed, set] = useState(thumb);
  return (
    <div className="ws-pattern wm-snackbar-sample">
      {removed ? (
        <div className="toast row" role="status">
          삭제했어요.<button onClick={() => set(false)}>실행 취소</button>
        </div>
      ) : (
        <article className="row">
          海 바다 해<button onClick={() => set(true)}>삭제</button>
        </article>
      )}
    </div>
  );
}
export { Snackbar as Demo };
