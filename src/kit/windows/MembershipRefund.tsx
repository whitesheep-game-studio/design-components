import { MembershipRefund } from '../common/Gym';

/** 그만두고 돌려받기(Membership refund)의 windows 예제. 동작은 common/Gym.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MembershipRefund thumb={thumb} />;
}
