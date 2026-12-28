import { CardCopy } from '../common/Portrait';

/** 찍은 사진 옮기기(Card copy)의 windows 예제. 동작은 common/Portrait.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <CardCopy thumb={thumb} />;
}
