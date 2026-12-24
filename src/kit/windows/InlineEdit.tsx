import { InlineEdit } from '../common/Actions';

/** 제자리 편집(Inline edit)의 windows 예제. 동작은 common/Actions.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <InlineEdit thumb={thumb} platform="windows" />;
}
