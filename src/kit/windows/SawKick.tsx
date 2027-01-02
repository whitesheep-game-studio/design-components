import { SawKick } from '../common/TreeCare';

/** 톱이 튐(Saw kick)의 windows 예제. 동작은 common/TreeCare.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SawKick thumb={thumb} />;
}
