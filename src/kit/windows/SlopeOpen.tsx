import { SlopeOpen } from '../common/SkiResort';

/** 슬로프 열기 전에 보기(Slope open)의 windows 예제. 동작은 common/SkiResort.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SlopeOpen thumb={thumb} />;
}
