import { StainGuide } from '../common/Laundry';

/** 얼룩 지우기(Stain guide)의 windows 예제. 동작은 common/Laundry.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StainGuide thumb={thumb} />;
}
