import { TermsExplain } from '../common/Bank';

/** 상품 설명하고 묻기(Terms explained)의 windows 예제. 동작은 common/Bank.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TermsExplain thumb={thumb} />;
}
