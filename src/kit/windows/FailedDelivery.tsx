import { FailedDelivery } from '../common/Logistics';

/** 못 전한 물건(Failed delivery)의 windows 예제. 동작은 common/Logistics.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FailedDelivery thumb={thumb} />;
}
