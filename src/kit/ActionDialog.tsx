import { useState } from 'react';
import { useOverlay } from './a11y';
import './patterns.css';
export type ActionProps = {
  thumb?: boolean;
  onChange?: (value: string) => void;
  title?: string;
  trigger?: string;
  actions?: string[];
};
export function ActionDialog({
  thumb = false,
  onChange,
  title,
  trigger,
  actions,
  className,
}: ActionProps & { className: string }) {
  const [open, show] = useState(thumb);
  const [result, setResult] = useState('');
  const overlay = useOverlay<HTMLElement>(open, () => show(false));
  return (
    <div className={'ws-pattern ' + className}>
      <button type="button" className="primary" onClick={() => show(true)}>
        {trigger}
      </button>
      <output>{result}</output>
      {open && (
        <div
          className="shade"
          onClick={(e) => {
            if (e.target === e.currentTarget) show(false);
          }}
        >
          <article role="dialog" aria-modal="true" aria-label={title} {...overlay}>
            <strong>{title}</strong>
            <div className="row">
              <button type="button" onClick={() => show(false)}>
                취소
              </button>
              {actions?.map((label, i) => (
                <button
                  type="button"
                  className={i === actions.length - 1 ? 'primary' : ''}
                  key={label}
                  onClick={() => {
                    setResult(label + ' 선택');
                    onChange?.(label);
                    show(false);
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
