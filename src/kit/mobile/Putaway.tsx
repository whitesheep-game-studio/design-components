import { Putaway } from '../common/Storage';

/** 넣을 자리 찾기(Putaway)의 mobile 예제. 동작은 common/Storage.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <Putaway thumb={thumb} />;
}
