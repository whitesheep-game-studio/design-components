import { RetouchNote } from '../common/Portrait';

/** 고칠 곳 적기(Retouch note)의 windows 예제. 동작은 common/Portrait.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RetouchNote thumb={thumb} />;
}
