import { ProofSign } from '../common/PrintShop';

/** 찍기 전에 확인받기(Proof sign)의 windows 예제. 동작은 common/PrintShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ProofSign thumb={thumb} />;
}
