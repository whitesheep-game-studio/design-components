import { AnkleStill } from '../common/ClimbGym';

/** 떨어져 다쳤을 때(Ankle still)의 windows 예제. 동작은 common/ClimbGym.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AnkleStill thumb={thumb} />;
}
