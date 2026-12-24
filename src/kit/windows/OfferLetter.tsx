import { OfferLetter } from '../common/Career';

/** 합격 제안 받기(Offer letter)의 windows 예제. 동작은 common/Career.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OfferLetter thumb={thumb} />;
}
