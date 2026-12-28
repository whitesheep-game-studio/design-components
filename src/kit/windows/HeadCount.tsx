import { HeadCount } from '../common/Daycare';

/** 아이 수 세기(Head count)의 windows 예제. 동작은 common/Daycare.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HeadCount thumb={thumb} />;
}
