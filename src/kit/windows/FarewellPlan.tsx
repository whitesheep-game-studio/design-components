import { FarewellPlan } from '../common/Vet';

/** 보내는 날 준비(Farewell plan)의 windows 예제. 동작은 common/Vet.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FarewellPlan thumb={thumb} />;
}
