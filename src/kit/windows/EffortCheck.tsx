import { EffortCheck } from '../common/Gym';

/** 힘든 만큼 맞추기(Effort check)의 windows 예제. 동작은 common/Gym.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <EffortCheck thumb={thumb} />;
}
