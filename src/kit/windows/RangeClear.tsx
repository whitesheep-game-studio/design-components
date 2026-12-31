import { RangeClear } from '../common/GolfRange';

/** 공 줍기 전에 멈추기(Range clear)의 windows 예제. 동작은 common/GolfRange.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RangeClear thumb={thumb} />;
}
