import { PressTest } from '../common/Mending';

/** 다리기 전에 시험하기(Press test)의 windows 예제. 동작은 common/Mending.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PressTest thumb={thumb} />;
}
