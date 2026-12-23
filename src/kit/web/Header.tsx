import { SiteHeader } from '../common/Shell';

/** 헤더 · 메인 메뉴(web). 동작은 common/Shell.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <SiteHeader />;
}
