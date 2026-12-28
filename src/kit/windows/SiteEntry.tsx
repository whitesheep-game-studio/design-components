import { SiteEntry } from '../common/Site';

/** 현장 들어가기(Site entry)의 windows 예제. 동작은 common/Site.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SiteEntry thumb={thumb} />;
}
