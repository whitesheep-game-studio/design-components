import { PortionGuide } from '../common/Pet';

/** 사료 양 어림하기(Portion guide)의 windows 예제. 동작은 common/Pet.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PortionGuide thumb={thumb} />;
}
