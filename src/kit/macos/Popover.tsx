import { Popover } from '../common/Hig';

/** WSDS 0.3.2 Popover 명세의 macOS 예제(NSPopover). 동작은 common/Hig.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Popover thumb={thumb} />;
}
