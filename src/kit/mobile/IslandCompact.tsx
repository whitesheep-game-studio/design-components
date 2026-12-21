import { useState } from 'react';
import { AppBackdrop, IslandBar, activityOf, useCountdown } from './LiveActivity';
import type { ActivityKind } from './LiveActivity';

const KINDS: { kind: ActivityKind; label: string }[] = [
  { kind: 'timer', label: '학습 타이머' },
  { kind: 'download', label: '다운로드' },
  { kind: 'review', label: '오늘 복습' },
];

/** 컴팩트: 섬 양옆에 앞(아이콘)·뒤(값) 한 가지씩. 누르면 확장 모양으로 바뀐다(실기기에서는 길게 누르기). */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  const [kind, setKind] = useState<ActivityKind>('timer');
  const [open, setOpen] = useState(false);
  const [left] = useCountdown(24 * 60 + 13, !thumb && kind === 'timer');
  const a = activityOf(kind, left);
  return (
    <div className="la-root">
      <IslandBar mode={open ? 'expanded' : 'compact'} activity={a} onToggle={() => setOpen((v) => !v)} />
      <AppBackdrop>
        <div className="la-controls" role="group" aria-label="활동 종류">
          {KINDS.map((k) => (
            <button key={k.kind} type="button" className="la-chip" aria-pressed={kind === k.kind} onClick={() => setKind(k.kind)}>
              {k.label}
            </button>
          ))}
        </div>
        <p className="la-note">컴팩트는 앞에 무엇인지(아이콘), 뒤에 지금 값(시간·진행률·개수) 하나만 둔다. 섬을 누르면 확장 모양을 볼 수 있다.</p>
      </AppBackdrop>
    </div>
  );
}
