import { RayAlarm } from '../common/ScrapYard';

/** 방사선 경보(Ray alarm)의 windows 예제. 동작은 common/ScrapYard.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RayAlarm thumb={thumb} />;
}
