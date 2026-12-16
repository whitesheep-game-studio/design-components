import { useState, type ReactNode } from 'react';
import './patterns.css';

export type PanelProps = {
  options?: { label: string; content: ReactNode }[];
  onChange?: (value: string) => void;
  thumb?: boolean;
};

export function SelectionPanel({
  options,
  onChange,
  className,
  vertical = false,
}: Required<Pick<PanelProps, 'options'>> & PanelProps & { className: string; vertical?: boolean }) {
  const [index, setIndex] = useState(0);
  const selected = options[index] ?? options[0];
  return (
    <div className={'ws-pattern ' + className}>
      <div className={vertical ? 'split' : undefined}>
        <nav className={vertical ? 'rail' : undefined}>
          {options.map((option, i) => (
            <button
              type="button"
              key={option.label}
              aria-pressed={selected === option}
              onClick={() => {
                setIndex(i);
                onChange?.(option.label);
              }}
            >
              {option.label}
            </button>
          ))}
        </nav>
        <article aria-live="polite">{selected?.content}</article>
      </div>
    </div>
  );
}
