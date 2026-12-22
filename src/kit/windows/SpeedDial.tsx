import { SpeedDial } from '../common/Plus';

/** WSDS 1.2.0 Speed dial 명세의 windows 예제. 동작은 common/Plus.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SpeedDial thumb={thumb} />;
}
