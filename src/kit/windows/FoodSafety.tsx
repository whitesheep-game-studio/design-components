import { FoodSafety } from '../common/Pet';

/** 먹어도 되는지 보기(Food safety check)의 windows 예제. 동작은 common/Pet.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FoodSafety thumb={thumb} />;
}
