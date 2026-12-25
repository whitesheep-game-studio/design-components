import { ItemLabel } from '../common/Storage';

/** 물건 이름표 뽑기(Item label)의 windows 예제. 동작은 common/Storage.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ItemLabel thumb={thumb} />;
}
