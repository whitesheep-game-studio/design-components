import { RefillMatch } from '../common/Stationery';

/** 볼펜 심 맞추기(Refill match)의 windows 예제. 동작은 common/Stationery.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RefillMatch thumb={thumb} />;
}
