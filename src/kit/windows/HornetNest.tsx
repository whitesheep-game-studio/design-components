import { HornetNest } from '../common/TreeCare';

/** 말벌집(Hornet nest)의 windows 예제. 동작은 common/TreeCare.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HornetNest thumb={thumb} />;
}
