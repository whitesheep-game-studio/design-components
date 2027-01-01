import { DropCut } from '../common/WallFloor';

/** 무늬 맞춰 자르기(Drop cut)의 windows 예제. 동작은 common/WallFloor.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DropCut thumb={thumb} />;
}
