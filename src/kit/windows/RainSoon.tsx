import { RainSoon } from '../common/Weather';

/** 곧 올 비(Rain soon)의 windows 예제. 동작은 common/Weather.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RainSoon thumb={thumb} />;
}
