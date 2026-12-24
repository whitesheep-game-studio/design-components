import { SelectionBar } from '../common/Actions';

/** 고른 항목 동작 막대(Selection bar)의 windows 예제. 동작은 common/Actions.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SelectionBar thumb={thumb} platform="windows" />;
}
