import { GroupRows } from '../common/Portrait';

/** 단체 자리 잡기(Group rows)의 windows 예제. 동작은 common/Portrait.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GroupRows thumb={thumb} />;
}
