import { ActionGuide } from '../common/Safety';

/** 지금 할 일(Action guide)의 windows 예제. 동작은 common/Safety.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ActionGuide thumb={thumb} />;
}
