import { MelonCut } from '../common/Greengrocer';

/** 수박 잘라 팔기(Melon cut)의 windows 예제. 동작은 common/Greengrocer.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MelonCut thumb={thumb} />;
}
