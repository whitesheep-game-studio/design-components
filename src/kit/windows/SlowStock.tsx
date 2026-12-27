import { SlowStock } from '../common/Storage';

/** 안 나가는 물건(Slow stock)의 windows 예제. 동작은 common/Storage.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SlowStock thumb={thumb} />;
}
