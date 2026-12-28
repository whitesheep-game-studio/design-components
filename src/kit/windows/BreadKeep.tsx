import { BreadKeep } from '../common/Bakery';

/** 빵 두는 곳(Bread storage)의 windows 예제. 동작은 common/Bakery.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BreadKeep thumb={thumb} />;
}
