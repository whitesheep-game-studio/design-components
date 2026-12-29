import { CutMap } from '../common/Butcher';

/** 부위 짚기(Cut map)의 windows 예제. 동작은 common/Butcher.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CutMap thumb={thumb} />;
}
