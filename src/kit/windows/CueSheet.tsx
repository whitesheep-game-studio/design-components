import { CueSheet } from '../common/Theater';

/** 무대 신호표(Cue sheet)의 windows 예제. 동작은 common/Theater.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CueSheet thumb={thumb} />;
}
