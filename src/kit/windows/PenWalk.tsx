import { PenWalk } from '../common/FishFarm';

/** 가두리 발판(Pen walk)의 windows 예제. 동작은 common/FishFarm.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PenWalk thumb={thumb} />;
}
