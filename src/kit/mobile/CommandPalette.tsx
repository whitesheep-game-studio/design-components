import { CommandPalette } from '../common/Biz';

/** WSDS 1.5.0 Command palette 명세의 mobile 예제. 동작은 common/Biz.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CommandPalette thumb={thumb} keyStyle="none" />;
}
