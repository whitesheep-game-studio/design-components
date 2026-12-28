import { DrinkAllergy } from '../common/Cafe';

/** 알레르기 주문 만들기(Allergy drink)의 windows 예제. 동작은 common/Cafe.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DrinkAllergy thumb={thumb} />;
}
