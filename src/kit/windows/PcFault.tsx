import { PcFault } from '../common/PcRoom';

/** PC 고장(PC fault)의 windows 예제. 동작은 common/PcRoom.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PcFault thumb={thumb} />;
}
