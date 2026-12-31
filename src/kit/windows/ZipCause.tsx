import { ZipCause } from '../common/Mending';

/** 지퍼 까닭 찾기(Zip cause)의 windows 예제. 동작은 common/Mending.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ZipCause thumb={thumb} />;
}
