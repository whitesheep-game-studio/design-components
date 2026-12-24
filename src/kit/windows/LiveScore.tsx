import { LiveScore } from '../common/Sport';

/** 실시간 점수(Live score)의 windows 예제. 동작은 common/Sport.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LiveScore thumb={thumb} />;
}
