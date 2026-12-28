import { WeightDose } from '../common/Vet';

/** 몸무게로 약 재기(Weight dose)의 windows 예제. 동작은 common/Vet.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WeightDose thumb={thumb} />;
}
