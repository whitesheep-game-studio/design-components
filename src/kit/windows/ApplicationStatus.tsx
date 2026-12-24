import { ApplicationStatus } from '../common/Civic';

/** 신청 진행 보기(Application status)의 windows 예제. 동작은 common/Civic.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ApplicationStatus thumb={thumb} />;
}
