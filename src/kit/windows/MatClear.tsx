import { MatClear } from '../common/ClimbGym';

/** 매트 비우기(Mat clear)의 windows 예제. 동작은 common/ClimbGym.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MatClear thumb={thumb} />;
}
