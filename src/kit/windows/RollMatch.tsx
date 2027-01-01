import { RollMatch } from '../common/WallFloor';

/** 벽지 롤 번호 맞추기(Roll match)의 windows 예제. 동작은 common/WallFloor.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RollMatch thumb={thumb} />;
}
