import { StemPicker } from '../common/Florist';

/** 꽃 골라 담기(Stem picker)의 windows 예제. 동작은 common/Florist.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StemPicker thumb={thumb} />;
}
