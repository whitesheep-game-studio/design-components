import { MultiSelect } from '../common/Actions';

/** 여러 개 고르기(Multi-select)의 windows 예제. 동작은 common/Actions.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MultiSelect thumb={thumb} platform="windows" />;
}
