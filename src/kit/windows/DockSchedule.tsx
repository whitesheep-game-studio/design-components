import { DockSchedule } from '../common/Logistics';

/** 하역장 시간(Dock schedule)의 windows 예제. 동작은 common/Logistics.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DockSchedule thumb={thumb} />;
}
