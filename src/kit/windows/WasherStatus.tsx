import { WasherStatus } from '../common/Laundry';

/** 빈 세탁기 보기(Washer status)의 windows 예제. 동작은 common/Laundry.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WasherStatus thumb={thumb} />;
}
