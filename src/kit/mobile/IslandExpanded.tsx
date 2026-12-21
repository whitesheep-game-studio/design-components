import { useState } from 'react';
import { Icon } from '../Icon';
import { AppBackdrop, Bar, IslandBar, activityOf, clock, useCountdown } from './LiveActivity';

/** 확장: 앞(아이콘) · 가운데(제목·보조) · 뒤(큰 값), 아래(진행 막대와 버튼 2개까지). */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  const [open, setOpen] = useState(true);
  const [running, setRunning] = useState(true);
  const [left, setLeft] = useCountdown(24 * 60 + 13, !thumb && running);
  const a = activityOf('timer', left);
  return (
    <div className="la-root">
      <IslandBar
        mode={open ? 'expanded' : 'compact'}
        activity={a}
        onToggle={() => setOpen((v) => !v)}
        expanded={
          <>
            <Bar value={a.progress} />
            <div className="la-actions">
              <button type="button" className="la-pill is-accent" onClick={() => setRunning((v) => !v)}>
                <Icon name={running ? 'pause' : 'play_arrow'} size={20} filled />
                {running ? '일시정지' : '계속'}
              </button>
              <button type="button" className="la-pill" onClick={() => (setLeft(25 * 60), setRunning(false))}>
                <Icon name="stop" size={20} filled />
                종료
              </button>
            </div>
          </>
        }
      />
      <AppBackdrop>
        <p className="la-note" aria-live="polite">
          {running ? `남은 시간 ${clock(left)}` : '멈춤'} · 확장 안 버튼은 앱을 열지 않고 바로 동작한다. 섬 바깥을 누르면 컴팩트로 돌아간다.
        </p>
      </AppBackdrop>
    </div>
  );
}
