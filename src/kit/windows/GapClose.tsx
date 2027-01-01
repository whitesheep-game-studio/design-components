import { GapClose } from '../common/PestControl';

/** 틈 막기(Gap close)의 windows 예제. 동작은 common/PestControl.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GapClose thumb={thumb} />;
}
