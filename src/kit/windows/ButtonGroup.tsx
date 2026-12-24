import { ButtonGroup } from '../common/Actions';

/** 버튼 묶음(Button group)의 windows 예제. 동작은 common/Actions.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ButtonGroup thumb={thumb} platform="windows" />;
}
