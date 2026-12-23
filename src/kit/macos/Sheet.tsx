import { useId, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { useOverlay } from '../a11y';
import { Icon } from '../Icon';
import './Sheet.css';
import { josa } from '../common/josa';

export type SheetProps = {
  open: boolean;
  title: string;
  /** 제목 아래 한두 줄 설명. */
  message?: string;
  children?: ReactNode;
  /** 주 동작. 가장 오른쪽에 놓이고 Return 으로 실행된다. */
  confirmLabel: string;
  onConfirm: () => void;
  /** 취소. 주 동작 왼쪽에 놓이고 Esc · ⌘. 으로 실행된다. */
  cancelLabel?: string;
  onCancel: () => void;
};

/** 창에 붙어 뜨는 모달 시트. 그 창의 작업만 막고, macOS 순서대로 주 동작이 오른쪽이다. */
export function Sheet({ open, title, message, children, confirmLabel, onConfirm, cancelLabel = '취소', onCancel }: SheetProps) {
  const { ref, onKeyDown } = useOverlay<HTMLDivElement>(open, onCancel);
  const titleId = useId();
  if (!open) return null;
  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === '.' && event.metaKey) { event.preventDefault(); onCancel(); return; }
    if (event.key === 'Enter' && !(event.target instanceof HTMLButtonElement) && !(event.target instanceof HTMLTextAreaElement)) { event.preventDefault(); onConfirm(); return; }
    onKeyDown(event);
  };
  return (
    <div className="wx-sheet-layer">
      <div ref={ref} className="wx-sheet" role="dialog" aria-modal="true" aria-labelledby={titleId} onKeyDown={handleKeyDown}>
        <h2 id={titleId} className="wx-headline">{title}</h2>
        {message && <p className="wx-sheet-message">{message}</p>}
        {children && <div className="wx-sheet-content">{children}</div>}
        <div className="wx-sheet-actions">
          <button className="wx-btn is-large" onClick={onCancel}>{cancelLabel}</button>
          <button className="wx-btn is-large is-default" onClick={onConfirm}>{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}

export function Demo({ thumb = false }: { thumb?: boolean }) {
  const [open, setOpen] = useState(thumb);
  const [name, setName] = useState('N5 필수 한자');
  const [status, setStatus] = useState('한자 80자 · 어제 수정');
  return (
    <div className="wx-sheet-demo">
      <div className="wx-sheet-demo-bar">
        <span className="wx-headline">N5 필수 한자</span>
        <button className="wx-btn" onClick={() => setOpen(true)}><Icon name="ios_share" size={16} />내보내기…</button>
      </div>
      <p className="wx-footnote" role="status">{status}</p>
      <Sheet
        open={open}
        title="단어장 내보내기"
        message="고른 형식으로 파일을 만들어 다운로드 폴더에 저장합니다."
        confirmLabel="내보내기"
        onConfirm={() => { setStatus(`${josa(`「${name}」`, '을/를')} 내보냈습니다.`); setOpen(false); }}
        onCancel={() => setOpen(false)}
      >
        <label className="wx-sheet-row"><span>이름</span><input className="wx-input" value={name} onChange={event => setName(event.target.value)} /></label>
        <label className="wx-sheet-row"><span>형식</span>
          <select className="ws-select" defaultValue="csv"><option value="csv">CSV (쉼표로 구분)</option><option value="json">JSON</option><option value="pdf">PDF 인쇄용</option></select>
        </label>
      </Sheet>
    </div>
  );
}
