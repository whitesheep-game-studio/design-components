import { OnlineCheckin } from '../common/Airport';

/** 탑승 수속(Online check-in)의 windows 예제. 동작은 common/Airport.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OnlineCheckin thumb={thumb} />;
}
