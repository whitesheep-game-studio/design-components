import { OrderCheck } from '../common/Ward';

/** 처방 넣기 전 확인(Order check)의 windows 예제. 동작은 common/Ward.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OrderCheck thumb={thumb} />;
}
