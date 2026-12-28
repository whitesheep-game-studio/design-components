import { FrameFit } from '../common/Optic';

/** 안경테 맞는지 보기(Frame fit)의 windows 예제. 동작은 common/Optic.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FrameFit thumb={thumb} />;
}
