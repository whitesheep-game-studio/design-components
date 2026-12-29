import { WeeklyDishes } from '../common/SideDish';

/** 매주 반찬 싸기(Weekly dishes)의 windows 예제. 동작은 common/SideDish.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WeeklyDishes thumb={thumb} />;
}
