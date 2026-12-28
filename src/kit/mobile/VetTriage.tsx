import { VetTriage } from '../common/Vet';

/** 급한 순서 보기(Vet triage)의 mobile 예제. 동작은 common/Vet.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VetTriage thumb={thumb} />;
}
