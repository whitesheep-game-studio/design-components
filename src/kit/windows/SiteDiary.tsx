import { SiteDiary } from '../common/Site';

/** 작업 일보(Site diary)의 windows 예제. 동작은 common/Site.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SiteDiary thumb={thumb} />;
}
