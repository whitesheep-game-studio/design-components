import { HomeAlert } from '../common/SmartHome';

/** 집 위험 알림(Home safety alert)의 windows 예제. 동작은 common/SmartHome.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HomeAlert thumb={thumb} />;
}
