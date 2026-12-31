import { BathSide } from '../common/Bathhouse';

/** 아이 탕 고르기(Bath side)의 windows 예제. 동작은 common/Bathhouse.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BathSide thumb={thumb} />;
}
