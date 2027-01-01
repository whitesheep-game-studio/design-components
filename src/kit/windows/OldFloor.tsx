import { OldFloor } from '../common/WallFloor';

/** 헌 바닥 뜯기(Old floor)의 windows 예제. 동작은 common/WallFloor.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <OldFloor thumb={thumb} />;
}
