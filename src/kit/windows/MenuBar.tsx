import { MenuBar } from '../common/Hig';

/** WSDS 0.3.2 Menu bar 명세의 Windows 예제(창 안 메뉴 막대, Ctrl 단축키). 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MenuBar thumb={thumb} mac={false} />;
}
