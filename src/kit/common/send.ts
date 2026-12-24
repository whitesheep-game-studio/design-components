import { useState } from 'react';
import type { RefObject } from 'react';
import { useLater } from './later';
import type { Demo } from './States';

/** 보내기의 네 걸음. 답을 받기 전에는 "보냈다"고 하지 않고, 하는 중에는 두 번 눌리지 않는다. 상태 고르기의 '실패'에서는 실패한 모습을 바로 보이고, 다시 보내도 실패로 끝난다. */
export function useSend(demo: Demo, focus?: RefObject<HTMLElement | null>) {
  const [phase, setPhase] = useState<'idle' | 'busy' | 'done' | 'failed'>('idle');
  const later = useLater();
  const go = (after?: () => void) => {
    if (phase === 'busy') return;
    setPhase('busy');
    later(900, () => {
      if (demo.is('failed')) { setPhase('failed'); return; }
      setPhase('done');
      after?.();
      setTimeout(() => focus?.current?.focus());
    });
  };
  return { phase, busy: phase === 'busy', done: phase === 'done', failed: phase === 'failed' || (phase === 'idle' && demo.is('failed')), go, reset: () => setPhase('idle') };
}
