import { LoopGuard } from '../common/Groomshop';

/** 미용대 지키기(Loop guard)의 windows 예제. 동작은 common/Groomshop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LoopGuard thumb={thumb} />;
}
