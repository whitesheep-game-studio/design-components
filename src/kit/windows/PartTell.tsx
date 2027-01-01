import { PartTell } from '../common/PhoneFix';

/** 부품 알리기(Part tell)의 windows 예제. 동작은 common/PhoneFix.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PartTell thumb={thumb} />;
}
