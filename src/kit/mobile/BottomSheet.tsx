import { useId, useRef, useState } from 'react';
import type { PointerEvent, ReactNode } from 'react';
import { useOverlay } from '../a11y';
import './BottomSheet.css';

export type BottomSheetProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** 바닥에 붙는 동작 영역(주 버튼 등). */
  footer?: ReactNode;
};

/** 아래에서 올라오는 모달 판. 딤을 누르거나 손잡이를 아래로 끌거나 Esc 로 닫는다. */
export function BottomSheet({ open, onClose, title, children, footer }: BottomSheetProps) {
  const { ref, onKeyDown } = useOverlay<HTMLDivElement>(open, onClose);
  const titleId = useId();
  const dragStart = useRef<number | null>(null);
  const [offset, setOffset] = useState(0);
  if (!open) return null;

  const onPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    dragStart.current = event.clientY;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent) => {
    if (dragStart.current !== null) setOffset(Math.max(0, event.clientY - dragStart.current));
  };
  const onPointerUp = () => {
    if (dragStart.current === null) return;
    dragStart.current = null;
    const distance = offset;
    setOffset(0);
    if (distance > 96) onClose();
  };

  return (
    <>
      <div className="wm-scrim" onClick={onClose} />
      <div
        ref={ref}
        className={`wm-sheet${offset ? ' is-dragging' : ''}`}
        style={offset ? { transform: `translateY(${offset}px)` } : undefined}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onKeyDown={onKeyDown}
      >
        <button className="wm-sheet-grabber" aria-label="닫기" onClick={onClose} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
          <span />
        </button>
        <h2 id={titleId} className="wm-sheet-title">{title}</h2>
        <div className="wm-sheet-body">{children}</div>
        {footer && <div className="wm-sheet-footer">{footer}</div>}
      </div>
    </>
  );
}

const ranges = [
  { id: 'n5', label: 'JLPT N5', hint: '기초 한자 80자' },
  { id: 'n4', label: 'JLPT N4', hint: '생활 한자 170자' },
  { id: 'n3', label: 'JLPT N3', hint: '일상 한자 370자' },
];

export function Demo({ thumb = false }: { thumb?: boolean }) {
  const [open, setOpen] = useState(thumb);
  const [applied, setApplied] = useState('n5');
  const [picked, setPicked] = useState('n5');
  const current = ranges.find(range => range.id === applied)!;
  return (
    <div className="wm-screen">
      <header className="wm-topbar"><h2>오늘의 학습</h2></header>
      <div className="wm-screen-body">
        <div className="wm-card">
          <p className="wm-section-title">학습 범위</p>
          <p>{current.label}</p>
          <p className="wm-caption">{current.hint}</p>
        </div>
        <button className="wm-btn is-tonal is-wide" style={{ marginTop: 16 }} onClick={() => { setPicked(applied); setOpen(true); }}>학습 범위 바꾸기</button>
      </div>
      <BottomSheet
        open={open}
        onClose={() => setOpen(false)}
        title="학습 범위"
        footer={<button className="wm-btn is-filled is-wide" onClick={() => { setApplied(picked); setOpen(false); }}>적용</button>}
      >
        <div role="radiogroup" aria-label="학습 범위">
          {ranges.map(range => (
            <label key={range.id} className="wm-sheet-option">
              <input type="radio" name="wm-sheet-range" checked={picked === range.id} onChange={() => setPicked(range.id)} />
              <span>{range.label}<small>{range.hint}</small></span>
            </label>
          ))}
        </div>
      </BottomSheet>
    </div>
  );
}
