import { OverseasSlip } from '../common/Post';

/** 해외 소포 신고서(Overseas slip)의 windows 예제. 동작은 common/Post.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OverseasSlip thumb={thumb} />;
}
