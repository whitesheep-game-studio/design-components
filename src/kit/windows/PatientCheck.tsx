import { PatientCheck } from '../common/Ward';

/** 환자 확인(Patient check)의 windows 예제. 동작은 common/Ward.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PatientCheck thumb={thumb} />;
}
