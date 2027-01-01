import { DampWall } from '../common/WallFloor';

/** 젖은 벽 보기(Damp wall)의 windows 예제. 동작은 common/WallFloor.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DampWall thumb={thumb} />;
}
