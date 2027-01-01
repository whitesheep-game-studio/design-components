import { FloorDry } from '../common/WallFloor';

/** 바닥 말리고 깔기(Floor dry)의 windows 예제. 동작은 common/WallFloor.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FloorDry thumb={thumb} />;
}
