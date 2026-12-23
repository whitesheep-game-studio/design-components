import { SymptomIntake } from '../common/Clinic';

/** WSDS 1.13.0 Symptom intake 명세의 windows 예제. 동작은 common/Clinic.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SymptomIntake thumb={thumb} />;
}
