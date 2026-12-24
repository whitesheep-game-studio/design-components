import { useId, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useOverlay } from '../a11y';
import { SPRING, project, rubberBand, useDrag, useSpring } from '../common/physics';
import './BottomSheet.css';

export type BottomSheetProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** 바닥에 붙는 동작 영역(주 버튼 등). */
  footer?: ReactNode;
};

/** 아래에서 올라오는 모달 판. 딤을 누르거나 손잡이·제목을 아래로 끌거나 Esc 로 닫는다. 올라오는 중에도 잡을 수 있다. */
export function BottomSheet({ open, onClose, title, children, footer }: BottomSheetProps) {
  const { ref, onKeyDown } = useOverlay<HTMLDivElement>(open, onClose);
  const titleId = useId();
  const scrim = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(open);
  if (open && !shown) setShown(true);
  // 화면 밖까지 가는 거리. 띄운 시트(--ws-float-inset)는 바닥 여백만큼 더 내려간다.
  const height = () => (ref.current ? ref.current.offsetHeight + (parseFloat(getComputedStyle(ref.current).getPropertyValue('--ws-float-inset')) || 0) : 0);
  const y = useSpring(0, (value) => {
    if (ref.current) ref.current.style.transform = value ? `translateY(${value}px)` : '';
    if (scrim.current) scrim.current.style.opacity = String(Math.max(0, Math.min(1, 1 - value / (height() || 1))));
  });
  // 처음부터 열려 있으면(축소 미리보기) 움직임 없이 그 자리에 둔다.
  const wasOpen = useRef(open);
  const mounted = useRef(open);
  useLayoutEffect(() => {
    if (open && !wasOpen.current) {
      // 닫히는 중에 다시 열면 지금 위치에서 되돌아간다.
      if (!mounted.current) y.set(height());
      y.to(0);
    }
    if (!open && wasOpen.current) y.to(height(), { onRest: () => { mounted.current = false; setShown(false); } });
    if (open) mounted.current = true;
    wasOpen.current = open;
  }, [open]);
  const drag = useDrag({
    axis: 'y',
    onStart: () => { y.stop(); return y.value; },
    onMove: (at) => y.set(rubberBand(at, 0, Infinity, height())),
    onEnd: (at, velocity) => {
      y.to(0, { velocity, spring: velocity ? SPRING.momentum : SPRING.settle });
      if (project(at, velocity) > height() / 2) onClose();
    },
  });
  if (!open && !shown) return null;

  return (
    <>
      <div ref={scrim} className="wm-scrim" style={{ animation: 'none', pointerEvents: open ? undefined : 'none' }} onClick={onClose} />
      <div
        ref={ref}
        className="wm-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        inert={!open}
        onKeyDown={onKeyDown}
      >
        <div className="wm-sheet-drag" {...drag}>
          <button className="wm-sheet-grabber" aria-label="닫기" onClick={onClose}>
            <span />
          </button>
          <h2 id={titleId} className="wm-sheet-title">{title}</h2>
        </div>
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
