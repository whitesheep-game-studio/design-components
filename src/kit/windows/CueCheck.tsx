import { CueCheck } from '../common/Bowling';

/** 큐 살피기(Cue check)의 windows 예제. 동작은 common/Bowling.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CueCheck thumb={thumb} />;
}
