import { MowStone } from '../common/TreeCare';

/** 예초기(Mow stone)의 windows 예제. 동작은 common/TreeCare.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MowStone thumb={thumb} />;
}
