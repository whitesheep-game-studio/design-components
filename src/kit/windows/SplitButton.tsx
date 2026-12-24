import { SplitButton } from '../common/Actions';

/** 나눔 버튼(Split button)의 windows 예제. 동작은 common/Actions.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SplitButton thumb={thumb} platform="windows" />;
}
