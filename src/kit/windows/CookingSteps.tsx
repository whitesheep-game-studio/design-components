import { CookingSteps } from '../common/Cook';

/** 따라 요리하기(Cooking steps)의 windows 예제. 동작은 common/Cook.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CookingSteps thumb={thumb} />;
}
