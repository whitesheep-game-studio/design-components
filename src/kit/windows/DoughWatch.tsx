import { DoughWatch } from '../common/Bakery';

/** 반죽 부푼 것 보기(Dough watch)의 windows 예제. 동작은 common/Bakery.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DoughWatch thumb={thumb} />;
}
