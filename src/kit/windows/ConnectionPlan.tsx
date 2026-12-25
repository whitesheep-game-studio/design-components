import { ConnectionPlan } from '../common/Airport';

/** 갈아타기(Connection plan)의 windows 예제. 동작은 common/Airport.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ConnectionPlan thumb={thumb} />;
}
