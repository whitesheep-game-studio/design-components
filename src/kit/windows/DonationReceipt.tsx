import { DonationReceipt } from '../common/Giving';

/** 기부금 영수증(Donation receipt)의 windows 예제. 동작은 common/Giving.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DonationReceipt thumb={thumb} />;
}
