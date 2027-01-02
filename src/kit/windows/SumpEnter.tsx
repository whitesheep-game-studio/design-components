import { SumpEnter } from '../common/FishFarm';

/** 저수조 들어가기(Sump enter)의 windows 예제. 동작은 common/FishFarm.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SumpEnter thumb={thumb} />;
}
