import { SafeZone } from '../common/Elder';

/** 멀리 나가심 알림(Safe zone)의 windows 예제. 동작은 common/Elder.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SafeZone thumb={thumb} />;
}
