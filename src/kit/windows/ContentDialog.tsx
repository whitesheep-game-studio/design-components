import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { useOverlay } from '../a11y';
import { Icon } from '../Icon';
import './ContentDialog.css';

export type ContentDialogProps = {
  open: boolean;
  title: string;
  children: ReactNode;
  /** 주 동작. 가장 왼쪽에 놓이고 Enter 로 실행된다. */
  primaryLabel: string;
  onPrimary: () => void;
  /** 두 번째 동작(선택). */
  secondaryLabel?: string;
  onSecondary?: () => void;
  /** 닫기 동작. 가장 오른쪽에 놓이고 Esc 로 실행된다. */
  closeLabel?: string;
  onClose: () => void;
};

/** 앱 창 가운데 뜨는 모달 대화상자. Windows 순서대로 주 동작이 왼쪽, 취소가 오른쪽이다. */
export function ContentDialog({ open, title, children, primaryLabel, onPrimary, secondaryLabel, onSecondary, closeLabel = '취소', onClose }: ContentDialogProps) {
  const { ref, onKeyDown } = useOverlay<HTMLDivElement>(open, onClose, { initialFocus: '.wn-dialog-actions .is-accent' });
  const titleId = useId();
  const bodyId = useId();
  if (!open) return null;
  return (
    <div className="wn-smoke wn-dialog-layer">
      <div ref={ref} className="wn-dialog" role="dialog" aria-modal="true" aria-labelledby={titleId} aria-describedby={bodyId} onKeyDown={onKeyDown}>
        <div className="wn-dialog-body">
          <h2 id={titleId} className="wn-subtitle">{title}</h2>
          <div id={bodyId} className="wn-dialog-content">{children}</div>
        </div>
        <div className="wn-dialog-actions">
          <button className="wn-btn is-accent" onClick={onPrimary}>{primaryLabel}</button>
          {secondaryLabel && <button className="wn-btn" onClick={onSecondary}>{secondaryLabel}</button>}
          <button className="wn-btn" onClick={onClose}>{closeLabel}</button>
        </div>
      </div>
    </div>
  );
}

export function Demo({ thumb = false }: { thumb?: boolean }) {
  const [open, setOpen] = useState(thumb);
  const [result, setResult] = useState('변경 내용이 3건 있습니다.');
  const finish = (message: string) => { setResult(message); setOpen(false); };
  return (
    <div className="wn-dialog-demo">
      <p className="wn-subtitle">N5 필수 한자.kjdeck</p>
      <p className="wn-caption" role="status">{result}</p>
      <button className="wn-btn" onClick={() => setOpen(true)}><Icon name="close" size={16} />창 닫기</button>
      <ContentDialog
        open={open}
        title="변경 내용을 저장할까요?"
        primaryLabel="저장"
        onPrimary={() => finish('저장하고 닫았습니다.')}
        secondaryLabel="저장 안 함"
        onSecondary={() => finish('저장하지 않고 닫았습니다.')}
        onClose={() => finish('닫기를 취소했습니다.')}
      >
        <p>「N5 필수 한자」에 저장하지 않은 변경 내용이 3건 있습니다. 저장하지 않으면 사라집니다.</p>
      </ContentDialog>
    </div>
  );
}
