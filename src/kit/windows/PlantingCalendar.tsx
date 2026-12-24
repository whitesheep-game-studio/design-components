import { PlantingCalendar } from '../common/Farm';

/** 심는 때 달력(Planting calendar)의 windows 예제. 동작은 common/Farm.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PlantingCalendar thumb={thumb} />;
}
