import { WashTimer } from '../common/Laundry';

/** 내 빨래 보기(Wash timer)의 windows 예제. 동작은 common/Laundry.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WashTimer thumb={thumb} />;
}
