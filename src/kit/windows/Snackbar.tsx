import { Snackbar } from '../common/More';

/** WSDS Snackbar 명세의 windows 예제. 동작은 common/More.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Snackbar thumb={thumb} />;
}
