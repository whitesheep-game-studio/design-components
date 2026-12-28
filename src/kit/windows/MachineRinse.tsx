import { MachineRinse } from '../common/Cafe';

/** 커피 머신 씻기(Machine rinse)의 windows 예제. 동작은 common/Cafe.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MachineRinse thumb={thumb} />;
}
