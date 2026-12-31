import { ClassList } from '../common/Stationery';

/** 반 준비물 챙기기(Class list)의 windows 예제. 동작은 common/Stationery.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ClassList thumb={thumb} />;
}
