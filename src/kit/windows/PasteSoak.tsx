import { PasteSoak } from '../common/WallFloor';

/** 풀 불리기(Paste soak)의 windows 예제. 동작은 common/WallFloor.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PasteSoak thumb={thumb} />;
}
