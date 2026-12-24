import { BloodDonation } from '../common/Giving';

/** 헌혈할 수 있는 날(Blood donation day)의 windows 예제. 동작은 common/Giving.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BloodDonation thumb={thumb} />;
}
