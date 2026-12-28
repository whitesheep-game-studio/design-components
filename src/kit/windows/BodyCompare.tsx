import { BodyCompare } from '../common/Gym';

/** 몸 재기 견주기(Body compare)의 windows 예제. 동작은 common/Gym.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BodyCompare thumb={thumb} />;
}
