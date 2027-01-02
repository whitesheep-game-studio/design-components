import { HungTree } from '../common/TreeCare';

/** 걸린 나무(Hung tree)의 windows 예제. 동작은 common/TreeCare.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HungTree thumb={thumb} />;
}
