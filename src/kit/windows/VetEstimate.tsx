import { VetEstimate } from '../common/Vet';

/** 진료비 미리 알리기(Vet estimate)의 windows 예제. 동작은 common/Vet.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VetEstimate thumb={thumb} />;
}
