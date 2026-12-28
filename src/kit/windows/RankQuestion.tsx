import { RankQuestion } from '../common/Survey';

/** 순서로 답하기(Rank question)의 windows 예제. 동작은 common/Survey.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RankQuestion thumb={thumb} />;
}
