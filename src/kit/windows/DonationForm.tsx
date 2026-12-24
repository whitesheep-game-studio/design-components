import { DonationForm } from '../common/Giving';

/** 기부하기(Donation form)의 windows 예제. 동작은 common/Giving.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DonationForm thumb={thumb} />;
}
