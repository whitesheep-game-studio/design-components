import { ColdOrNot } from '../common/Greengrocer';

/** 냉장고에 넣을지 보기(Cold or not)의 windows 예제. 동작은 common/Greengrocer.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ColdOrNot thumb={thumb} />;
}
