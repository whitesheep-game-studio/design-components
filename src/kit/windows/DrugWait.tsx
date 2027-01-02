import { DrugWait } from '../common/FishFarm';

/** 약 먹인 뒤 출하(Drug wait)의 windows 예제. 동작은 common/FishFarm.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DrugWait thumb={thumb} />;
}
