import { SurveyResults } from '../common/Survey';

/** 답 모아 보기(Survey results)의 windows 예제. 동작은 common/Survey.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SurveyResults thumb={thumb} />;
}
