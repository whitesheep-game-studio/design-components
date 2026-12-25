import { CrowdTimes } from '../common/Museum';

/** 붐비는 때(Crowd times)의 windows 예제. 동작은 common/Museum.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CrowdTimes thumb={thumb} />;
}
