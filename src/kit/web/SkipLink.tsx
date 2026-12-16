import { useRef } from 'react';
import '../patterns.css';
export function SkipLink() {
  const ref = useRef<HTMLElement>(null);
  return (
    <div className="ws-pattern ww-skip-link-sample">
      <button onClick={() => ref.current?.focus()}>본문 바로가기 ↓</button>
      <nav>
        <a href="https://github.com/whitesheep-game-studio">WhiteSheep GitHub</a>
      </nav>
      <article tabIndex={-1} ref={ref}>
        칸지결 사용 안내
      </article>
    </div>
  );
}
export { SkipLink as Demo };
