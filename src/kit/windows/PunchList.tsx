import { PunchList } from '../common/Site';

/** 고칠 곳 목록(Punch list)의 windows 예제. 동작은 common/Site.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PunchList thumb={thumb} />;
}
