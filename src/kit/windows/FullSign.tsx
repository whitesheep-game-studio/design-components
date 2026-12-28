import { FullSign } from '../common/Parking';

/** 만차 표지판(Full sign)의 windows 예제. 동작은 common/Parking.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FullSign thumb={thumb} />;
}
