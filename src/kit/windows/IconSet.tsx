import { IconSet } from '../common/Foundations';

/** WSDS 0.2.0 아이콘 가이드의 windows 예제. 동작은 common/Foundations.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <IconSet thumb={thumb} />;
}
