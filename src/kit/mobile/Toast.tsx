import { useState, useEffect } from 'react';
import '../patterns.css';
export function Toast({ thumb = false }: { thumb?: boolean } = {}) {
  const [stamp, set] = useState(thumb ? 1 : 0);
  useEffect(() => {
    if (!stamp || thumb) return;
    const timer = setTimeout(() => set(0), 2000);
    return () => clearTimeout(timer);
  }, [stamp, thumb]);
  return (
    <div className="ws-pattern wm-toast-sample">
      <button className="primary" onClick={() => set(Date.now())}>
        북마크 저장
      </button>
      {stamp > 0 && (
        <div className="toast" role="status">
          저장했어요.
        </div>
      )}
    </div>
  );
}
export { Toast as Demo };
