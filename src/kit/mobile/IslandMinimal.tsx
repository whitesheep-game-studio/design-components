import { useState } from 'react';
import { AppBackdrop, IslandBar, activityOf, useCountdown } from './LiveActivity';

/** 최소: 활동이 둘이면 하나는 섬에 붙고 하나는 떨어진 원으로 나뉜다. 각각 아이콘·진행 고리 하나만. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  const [both, setBoth] = useState(true);
  const [left] = useCountdown(24 * 60 + 13, !thumb);
  const timer = activityOf('timer', left);
  const download = activityOf('download');
  return (
    <div className="la-root">
      <IslandBar mode="compact" activity={timer} second={both ? download : undefined} />
      <AppBackdrop>
        <div className="la-controls">
          <button type="button" className="la-chip" aria-pressed={both} onClick={() => setBoth((v) => !v)}>
            두 번째 활동(다운로드) {both ? '끝내기' : '시작'}
          </button>
        </div>
        <p className="la-note">활동이 둘이면 둘 다 최소 모양이 된다. 글자는 넣지 않고 아이콘이나 진행 고리 하나로 알아보게 한다.</p>
      </AppBackdrop>
    </div>
  );
}
