import { EmergencyKit } from '../common/Safety';

/** 비상 가방(Emergency kit)의 windows 예제. 동작은 common/Safety.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EmergencyKit thumb={thumb} />;
}
