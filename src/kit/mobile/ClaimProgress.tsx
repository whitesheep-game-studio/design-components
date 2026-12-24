import { ClaimProgress } from '../common/Insure';

/** 청구 진행(Claim progress)의 mobile 예제. 동작은 common/Insure.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ClaimProgress thumb={thumb} />;
}
