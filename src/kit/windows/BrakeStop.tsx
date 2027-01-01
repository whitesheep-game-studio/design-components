import { BrakeStop } from '../common/Bikeshop';

/** 브레이크 보기(Brake stop)의 windows 예제. 동작은 common/Bikeshop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BrakeStop thumb={thumb} />;
}
