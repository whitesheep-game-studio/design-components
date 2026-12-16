import { useState } from 'react';
import '../patterns.css';
export function RecentSearch({
  onChange,
}: { thumb?: boolean; onChange?: import('react').FormEventHandler<HTMLDivElement> } = {}) {
  const [q, write] = useState('');
  const [list, set] = useState(['山', '바다']);
  return (
    <div className="ws-pattern wm-recent-search-sample" onChange={onChange}>
      <form
        className="row"
        onSubmit={(e) => {
          e.preventDefault();
          const term = q.trim();
          if (term) set([term, ...list.filter((x) => x !== term)].slice(0, 5));
        }}
      >
        <input type="search" aria-label="한자" value={q} onChange={(e) => write(e.target.value)} />
        <button>검색</button>
      </form>
      <strong>최근 검색어</strong>
      <div className="row">
        {list.map((x) => (
          <button key={x} onClick={() => write(x)}>
            {x}
          </button>
        ))}
      </div>
    </div>
  );
}
export { RecentSearch as Demo };
