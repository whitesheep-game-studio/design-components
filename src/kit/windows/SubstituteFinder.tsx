import { SubstituteFinder } from '../common/Cook';

/** 대신 쓸 재료(Substitute finder)의 windows 예제. 동작은 common/Cook.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SubstituteFinder thumb={thumb} />;
}
