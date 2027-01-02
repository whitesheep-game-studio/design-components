import { BrushStop } from '../common/CarWash';

/** 세차기 안에 들어가기(Brush stop)의 windows 예제. 동작은 common/CarWash.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BrushStop thumb={thumb} />;
}
