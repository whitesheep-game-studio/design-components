import { SnowRoof } from '../common/Greenhouse';

/** 눈 쌓인 지붕(Snow roof)의 windows 예제. 동작은 common/Greenhouse.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SnowRoof thumb={thumb} />;
}
