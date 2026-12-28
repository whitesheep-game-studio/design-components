import { CareRota } from '../common/Elder';

/** 가족이 나눠 돌보기(Care rota)의 windows 예제. 동작은 common/Elder.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CareRota thumb={thumb} />;
}
