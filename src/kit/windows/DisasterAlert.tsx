import { DisasterAlert } from '../common/Civic';

/** 재난 알림(Emergency alert)의 windows 예제. 동작은 common/Civic.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DisasterAlert thumb={thumb} />;
}
