import { useRef, useState } from 'react';
import '../patterns.css';
import './Carousel.css';
export function Carousel({ onChange }: { thumb?: boolean; onChange?: (value: string) => void } = {}) {
  const start = useRef(0);
  const items = ['1', '2', '3'];
  const content = ['山 산 산', '水 물 수', '火 불 화'];
  const [index, setIndex] = useState(0);
  return (
    <div className="ws-pattern wm-carousel-sample">
      <div>
        <nav>
          {items.map((label, i) => (
            <button
              key={label}
              aria-pressed={index === i}
              onClick={() => {
                setIndex(i);
                onChange?.(label);
              }}
            >
              {label}
            </button>
          ))}
        </nav>
        <article
          style={{ touchAction: 'pan-y' }}
          onPointerDown={(e) => {
            start.current = e.clientX;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerUp={(e) => {
            const dx = start.current - e.clientX;
            if (Math.abs(dx) > 40) {
              const next = (index + Math.sign(dx) + items.length) % items.length;
              setIndex(next);
              onChange?.(items[next]);
            }
          }}
          aria-live="polite"
        >
          {content[index]}
        </article>
      </div>
    </div>
  );
}
export { Carousel as Demo };
