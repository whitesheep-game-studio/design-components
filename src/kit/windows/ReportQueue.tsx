import { ReportQueue } from '../common/Community';

/** WSDS 1.12.0 Report queue 명세의 windows 예제. 동작은 common/Community.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ReportQueue thumb={thumb} />;
}
