import { ScoreKeeper } from '../common/Sport';

/** 점수 적기(Score keeper)의 windows 예제. 동작은 common/Sport.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ScoreKeeper thumb={thumb} />;
}
