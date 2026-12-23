import { Menu } from '../common/Navigation';

/** WSDS Menu 명세의 macos 예제. 동작은 common/Navigation.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <Menu thumb={thumb} mac />;
}
