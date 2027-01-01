import { HoldSpin } from '../common/ClimbGym';

/** 돌아가는 홀드(Hold spin)의 windows 예제. 동작은 common/ClimbGym.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HoldSpin thumb={thumb} />;
}
