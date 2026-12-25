import { VisitorParking } from '../common/Apt';

/** 손님 차 등록(Visitor parking)의 windows 예제. 동작은 common/Apt.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VisitorParking thumb={thumb} />;
}
