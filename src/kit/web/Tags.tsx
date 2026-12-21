import { useState } from 'react';
import { Icon } from '../Icon';
import '../patterns.css';
export function Tags() {
  const all = ['교육', '모바일', '한국어'];
  const [tags, set] = useState(all);
  return (
    <div className="ws-pattern ww-tags-sample">
      <nav>
        {tags.map((x) => (
          <button key={x} aria-label={`${x} 태그 지우기`} onClick={() => set(tags.filter((t) => t !== x))}>
            {x} <Icon name="close" size={16} />
          </button>
        ))}
        <mark>{tags.length}개</mark>
        <button onClick={() => set(all)}>복원</button>
      </nav>
    </div>
  );
}
export { Tags as Demo };
