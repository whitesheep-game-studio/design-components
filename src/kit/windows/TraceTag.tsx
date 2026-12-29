import { TraceTag } from '../common/Butcher';

/** 이력번호 맞추기(Trace tag)의 windows 예제. 동작은 common/Butcher.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <TraceTag thumb={thumb} />;
}
