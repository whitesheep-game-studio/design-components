import { LineCut } from '../common/FoodTruck';

/** 남은 만큼 줄 알리기(Line cut)의 windows 예제. 동작은 common/FoodTruck.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LineCut thumb={thumb} />;
}
