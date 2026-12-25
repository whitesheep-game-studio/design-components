import { LoadPlan } from '../common/Logistics';

/** 짐 싣기(Load plan)의 windows 예제. 동작은 common/Logistics.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LoadPlan thumb={thumb} />;
}
