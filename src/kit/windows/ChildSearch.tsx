import { ChildSearch } from '../common/KidsCafe';

/** 아이 찾기(Child search)의 windows 예제. 동작은 common/KidsCafe.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ChildSearch thumb={thumb} />;
}
