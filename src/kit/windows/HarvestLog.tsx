import { HarvestLog } from '../common/Farm';

/** 거둔 기록(Harvest log)의 windows 예제. 동작은 common/Farm.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HarvestLog thumb={thumb} />;
}
