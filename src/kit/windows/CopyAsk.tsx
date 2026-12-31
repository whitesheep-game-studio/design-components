import { CopyAsk } from '../common/Stationery';

/** 복사해도 되는지 보기(Copy ask)의 windows 예제. 동작은 common/Stationery.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CopyAsk thumb={thumb} />;
}
