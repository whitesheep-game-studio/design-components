import { RowCounter } from '../common/Craft';

/** 단 세기(Row counter)의 windows 예제. 동작은 common/Craft.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RowCounter thumb={thumb} />;
}
