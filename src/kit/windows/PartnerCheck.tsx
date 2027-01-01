import { PartnerCheck } from '../common/ClimbGym';

/** 오르기 전 서로 보기(Partner check)의 windows 예제. 동작은 common/ClimbGym.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PartnerCheck thumb={thumb} />;
}
