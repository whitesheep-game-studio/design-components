import { StylistPicker } from '../common/Salon';

/** 디자이너 고르기(Stylist picker)의 windows 예제. 동작은 common/Salon.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StylistPicker thumb={thumb} />;
}
