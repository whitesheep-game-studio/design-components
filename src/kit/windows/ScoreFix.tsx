import { ScoreFix } from '../common/Bowling';

/** 점수 고치기(Score fix)의 windows 예제. 동작은 common/Bowling.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ScoreFix thumb={thumb} />;
}
