import { BaitCount } from '../common/PestControl';

/** 쥐약 통 세기(Bait count)의 windows 예제. 동작은 common/PestControl.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BaitCount thumb={thumb} />;
}
