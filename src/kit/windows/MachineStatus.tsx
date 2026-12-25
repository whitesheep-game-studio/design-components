import { MachineStatus } from '../common/Factory';

/** 설비 상태(Machine status)의 windows 예제. 동작은 common/Factory.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MachineStatus thumb={thumb} />;
}
