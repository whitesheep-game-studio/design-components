import { HelpCenter } from '../common/Support';

/** WSDS 1.11.0 Help center 명세의 windows 예제. 동작은 common/Support.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HelpCenter thumb={thumb} />;
}
