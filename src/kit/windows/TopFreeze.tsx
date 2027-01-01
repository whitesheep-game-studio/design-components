import { TopFreeze } from '../common/ClimbGym';

/** 위에서 굳은 분 내리기(Top freeze)의 windows 예제. 동작은 common/ClimbGym.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TopFreeze thumb={thumb} />;
}
