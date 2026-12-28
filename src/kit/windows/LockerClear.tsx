import { LockerClear } from '../common/Gym';

/** 사물함 비우기(Locker clear-out)의 windows 예제. 동작은 common/Gym.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LockerClear thumb={thumb} />;
}
