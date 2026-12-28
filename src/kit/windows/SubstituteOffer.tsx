import { SubstituteOffer } from '../common/Pharmacy';

/** 같은 성분 약으로 바꾸기(Substitute offer)의 windows 예제. 동작은 common/Pharmacy.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SubstituteOffer thumb={thumb} />;
}
