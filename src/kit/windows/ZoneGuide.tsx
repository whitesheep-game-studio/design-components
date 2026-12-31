import { ZoneGuide } from '../common/StudyCafe';

/** 구역 안내(Zone guide)의 windows 예제. 동작은 common/StudyCafe.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ZoneGuide thumb={thumb} />;
}
