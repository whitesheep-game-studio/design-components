import { RepairHandback } from '../common/Garage';

/** 차 돌려주기(Repair handback)의 windows 예제. 동작은 common/Garage.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RepairHandback thumb={thumb} />;
}
