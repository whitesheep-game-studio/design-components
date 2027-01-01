import { BeeShut } from '../common/Greenhouse';

/** 약 치기 전 벌통(Bee shut)의 windows 예제. 동작은 common/Greenhouse.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BeeShut thumb={thumb} />;
}
