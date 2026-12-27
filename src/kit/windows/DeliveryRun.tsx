import { DeliveryRun } from '../common/Logistics';

/** 오늘 배송(Delivery run)의 windows 예제. 동작은 common/Logistics.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DeliveryRun thumb={thumb} />;
}
