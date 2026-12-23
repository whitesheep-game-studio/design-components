import { useId, useState } from 'react';
import { useOverlay } from './a11y';
import './patterns.css';
export type ActionProps = {
  thumb?: boolean;
  onChange?: (value: string) => void;
  title?: string;
  trigger?: string;
  actions?: string[];
  /** 무엇이 바뀌거나 지워지는지 알리는 설명. */
  description?: string;
  /** 되돌릴 수 없는 동작이면 켠다. 마지막 동작이 위험 색이 된다. */
  danger?: boolean;
};
export function ActionDialog({
  thumb = false,
  onChange,
  title,
  trigger,
  actions,
  description,
  danger = false,
  className,
}: ActionProps & { className: string }) {
  const [open, show] = useState(thumb);
  const [result, setResult] = useState('');
  const descriptionId = useId();
  const overlay = useOverlay<HTMLElement>(open, () => show(false));
  return (
    <div className={'ws-pattern ' + className}>
      <button type="button" className={danger ? 'danger-text' : 'primary'} onClick={() => show(true)}>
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
          <article role="dialog" aria-modal="true" aria-label={title} aria-describedby={description ? descriptionId : undefined} {...overlay}>
            <strong>{title}</strong>
            {description && <p id={descriptionId}>{description}</p>}
            <div className="row">
              <button type="button" onClick={() => show(false)}>
                취소
              </button>
              {actions?.map((label, i) => (
                <button
                  type="button"
                  className={i === actions.length - 1 ? (danger ? 'primary danger' : 'primary') : ''}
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
