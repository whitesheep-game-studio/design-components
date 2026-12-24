import { WateringSchedule } from '../common/Farm';

/** 물 주기(Watering schedule)의 windows 예제. 동작은 common/Farm.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WateringSchedule thumb={thumb} />;
}
