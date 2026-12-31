import { HerbWeigh } from '../common/HanClinic';

/** 약재 달기(Herb weigh)의 windows 예제. 동작은 common/HanClinic.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HerbWeigh thumb={thumb} />;
}
