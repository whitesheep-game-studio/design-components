import { SupplyShutoff } from '../common/Facility';

/** 물·전기 끊는 날(Supply shutoff)의 windows 예제. 동작은 common/Facility.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SupplyShutoff thumb={thumb} />;
}
