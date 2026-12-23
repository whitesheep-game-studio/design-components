import { MealLog } from '../common/Health';

/** WSDS 1.11.0 Meal log 명세의 windows 예제. 동작은 common/Health.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MealLog thumb={thumb} />;
}
