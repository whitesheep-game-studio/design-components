import { RopeFeel } from '../common/ClimbGym';

/** 로프 손으로 훑기(Rope feel)의 windows 예제. 동작은 common/ClimbGym.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RopeFeel thumb={thumb} />;
}
