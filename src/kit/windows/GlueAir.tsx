import { GlueAir } from '../common/WallFloor';

/** 본드 바르고 바람 통하기(Glue air)의 windows 예제. 동작은 common/WallFloor.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GlueAir thumb={thumb} />;
}
