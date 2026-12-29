import { LiveTank } from '../common/Fish';

/** 활어 수조(Live tank)의 windows 예제. 동작은 common/Fish.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LiveTank thumb={thumb} />;
}
