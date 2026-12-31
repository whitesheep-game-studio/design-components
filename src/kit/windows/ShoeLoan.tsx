import { ShoeLoan } from '../common/Bowling';

/** 신발 빌려주기(Shoe loan)의 windows 예제. 동작은 common/Bowling.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ShoeLoan thumb={thumb} />;
}
