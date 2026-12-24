import { EvidenceLog } from '../common/Legal';

/** 증거 모으기(Evidence log)의 windows 예제. 동작은 common/Legal.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EvidenceLog thumb={thumb} />;
}
