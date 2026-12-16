import { rovingKeyDown } from '../a11y';
import { useId, useState } from 'react';
import '../patterns.css';
export function Tabs({ onChange }: { thumb?: boolean; onChange?: (value: string) => void } = {}) {
  const id = useId();
  const items = ['소개', '변경 기록', '도움말'];
  const content = ['칸지결 · 매일 만나는 한자', '검색 속도를 개선했어요.', '설정에서 언어를 변경하세요.'];
  const [index, setIndex] = useState(0);
  return (
    <div className="ws-pattern ww-tabs-sample">
      <div>
        <nav
          role="tablist"
          aria-label="앱 정보"
          onKeyDown={(e) => rovingKeyDown(e, { selector: 'button', onMove: (el) => el.click() })}
        >
          {items.map((label, i) => (
            <button
              key={label}
              role="tab"
              id={id + i}
              aria-controls={id}
              tabIndex={index === i ? 0 : -1}
              aria-selected={index === i}
              onClick={() => {
                setIndex(i);
                onChange?.(label);
              }}
            >
              {label}
            </button>
          ))}
        </nav>
        <article role="tabpanel" tabIndex={0} id={id} aria-labelledby={id + index}>
          {content[index]}
        </article>
      </div>
    </div>
  );
}
export { Tabs as Demo };
