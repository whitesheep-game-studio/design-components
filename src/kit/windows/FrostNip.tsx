import { FrostNip } from '../common/SkiResort';

/** 언 손발 녹이기(Frost nip)의 windows 예제. 동작은 common/SkiResort.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FrostNip thumb={thumb} />;
}
