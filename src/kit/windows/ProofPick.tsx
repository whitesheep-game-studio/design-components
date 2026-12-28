import { ProofPick } from '../common/Portrait';

/** 손님 사진 고르기(Proof pick)의 windows 예제. 동작은 common/Portrait.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ProofPick thumb={thumb} />;
}
