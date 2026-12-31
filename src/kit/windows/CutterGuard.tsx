import { CutterGuard } from '../common/PrintShop';

/** 재단기 쓰기 전에(Cutter guard)의 windows 예제. 동작은 common/PrintShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CutterGuard thumb={thumb} />;
}
