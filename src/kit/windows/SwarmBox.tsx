import { SwarmBox } from '../common/Apiary';

/** 분봉 떼 담기(Swarm box)의 windows 예제. 동작은 common/Apiary.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SwarmBox thumb={thumb} />;
}
