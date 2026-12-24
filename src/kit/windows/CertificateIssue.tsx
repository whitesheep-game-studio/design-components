import { CertificateIssue } from '../common/Civic';

/** 증명서 떼기(Certificate issue)의 windows 예제. 동작은 common/Civic.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CertificateIssue thumb={thumb} />;
}
