import { MembershipPause } from '../common/Gym';

/** 쉬어 가기(Membership pause)의 windows 예제. 동작은 common/Gym.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MembershipPause thumb={thumb} />;
}
