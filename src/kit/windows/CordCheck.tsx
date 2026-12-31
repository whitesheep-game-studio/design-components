import { CordCheck } from '../common/Mending';

/** 아이 옷 끈 보기(Cord check)의 windows 예제. 동작은 common/Mending.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CordCheck thumb={thumb} />;
}
