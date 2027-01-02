import { TipFloor } from '../common/Refuse';

/** 짐 쏟기(Tip floor)의 windows 예제. 동작은 common/Refuse.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TipFloor thumb={thumb} />;
}
