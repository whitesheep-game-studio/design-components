import { MedicationSchedule } from '../common/Health';

/** WSDS 1.11.0 Medication schedule 명세의 windows 예제. 동작은 common/Health.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MedicationSchedule thumb={thumb} />;
}
