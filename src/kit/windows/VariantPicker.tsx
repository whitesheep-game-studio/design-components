import { VariantPicker } from '../common/Fashion';

/** 색과 치수 고르기(Variant picker)의 windows 예제. 동작은 common/Fashion.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VariantPicker thumb={thumb} />;
}
