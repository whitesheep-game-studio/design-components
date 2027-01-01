import { NailQuick } from '../common/Groomshop';

/** 발톱 깎기(Nail quick)의 windows 예제. 동작은 common/Groomshop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <NailQuick thumb={thumb} />;
}
