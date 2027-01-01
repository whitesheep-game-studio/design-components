import { GroomClear } from '../common/SkiResort';

/** 정설차 나가기 전에(Groom clear)의 windows 예제. 동작은 common/SkiResort.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GroomClear thumb={thumb} />;
}
