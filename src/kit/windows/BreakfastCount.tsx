import { BreakfastCount } from '../common/Hotel';

/** 아침밥 손님 세기(Breakfast count)의 windows 예제. 동작은 common/Hotel.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BreakfastCount thumb={thumb} />;
}
