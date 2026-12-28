import { SessionCount } from '../common/Gym';

/** 수업 횟수 같이 적기(Session count)의 windows 예제. 동작은 common/Gym.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SessionCount thumb={thumb} />;
}
