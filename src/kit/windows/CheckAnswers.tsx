import { CheckAnswers } from '../common/Survey';

/** 보내기 전 답 보기(Check answers)의 windows 예제. 동작은 common/Survey.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CheckAnswers thumb={thumb} />;
}
