import { NestBack } from '../common/PestControl';

/** 벌집에서 물러나기(Nest back)의 windows 예제. 동작은 common/PestControl.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <NestBack thumb={thumb} />;
}
