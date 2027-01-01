import { LeafSoak } from '../common/Schoolmeal';

/** 생채소 소독(Leaf soak)의 mobile 예제. 동작은 common/Schoolmeal.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LeafSoak thumb={thumb} />;
}
