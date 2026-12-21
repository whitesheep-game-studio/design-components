import { MenuBar } from '../common/Hig';

/** WSDS 0.3.2 Menu bar 명세의 macOS 예제(앱·파일·편집·보기·윈도우·도움말). 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MenuBar thumb={thumb} mac />;
}
