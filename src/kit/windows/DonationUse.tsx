import { DonationUse } from '../common/Giving';

/** 돈을 쓴 곳(Donation use report)의 windows 예제. 동작은 common/Giving.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DonationUse thumb={thumb} />;
}
