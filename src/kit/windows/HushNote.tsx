import { HushNote } from '../common/StudyCafe';

/** 조용히 알리기(Hush note)의 windows 예제. 동작은 common/StudyCafe.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HushNote thumb={thumb} />;
}
