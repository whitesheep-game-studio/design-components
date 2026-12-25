import { ColdChain } from '../common/Logistics';

/** 온도 지키며 옮기기(Cold chain log)의 windows 예제. 동작은 common/Logistics.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ColdChain thumb={thumb} />;
}
