import { StatusUpdate } from '../common/Project';

/** 이번 주 소식(Status update)의 windows 예제. 동작은 common/Project.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StatusUpdate thumb={thumb} />;
}
