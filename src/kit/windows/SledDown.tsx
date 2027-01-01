import { SledDown } from '../common/SkiResort';

/** 다친 분 썰매로 옮기기(Sled down)의 windows 예제. 동작은 common/SkiResort.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SledDown thumb={thumb} />;
}
