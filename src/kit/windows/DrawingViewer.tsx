import { DrawingViewer } from '../common/Site';

/** 도면 보기(Drawing viewer)의 windows 예제. 동작은 common/Site.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DrawingViewer thumb={thumb} />;
}
