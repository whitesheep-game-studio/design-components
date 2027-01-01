import { SwitchWrap } from '../common/WallFloor';

/** 스위치 둘레 바르기(Switch wrap)의 windows 예제. 동작은 common/WallFloor.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SwitchWrap thumb={thumb} />;
}
