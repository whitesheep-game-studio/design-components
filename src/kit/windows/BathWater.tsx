import { BathWater } from '../common/Bathhouse';

/** 탕 물 재기(Bath water)의 windows 예제. 동작은 common/Bathhouse.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BathWater thumb={thumb} />;
}
