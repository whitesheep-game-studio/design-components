import { PlantDiagnosis } from '../common/Farm';

/** 아픈 잎 살피기(Plant diagnosis)의 windows 예제. 동작은 common/Farm.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PlantDiagnosis thumb={thumb} />;
}
