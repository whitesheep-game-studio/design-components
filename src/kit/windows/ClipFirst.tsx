import { ClipFirst } from '../common/ClimbGym';

/** 자동 확보기 걸기(Clip first)의 windows 예제. 동작은 common/ClimbGym.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ClipFirst thumb={thumb} />;
}
