import { MatchJoin } from '../common/Sport';

/** 함께 뛸 사람 모으기(Pickup match)의 windows 예제. 동작은 common/Sport.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MatchJoin thumb={thumb} />;
}
