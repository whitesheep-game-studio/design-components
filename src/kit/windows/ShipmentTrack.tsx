import { ShipmentTrack } from '../common/Trade';

/** 화물 따라가기(Shipment tracking)의 windows 예제. 동작은 common/Trade.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ShipmentTrack thumb={thumb} />;
}
