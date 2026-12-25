import { DeliveryProof } from '../common/Logistics';

/** 전달 확인(Delivery proof)의 windows 예제. 동작은 common/Logistics.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DeliveryProof thumb={thumb} />;
}
