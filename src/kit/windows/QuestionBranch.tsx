import { QuestionBranch } from '../common/Survey';

/** 답에 따라 갈라지기(Question branch)의 windows 예제. 동작은 common/Survey.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <QuestionBranch thumb={thumb} />;
}
