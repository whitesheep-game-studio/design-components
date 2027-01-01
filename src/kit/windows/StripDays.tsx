import { StripDays } from '../common/Apiary';

/** 약 스트립 날 세기(Strip days)의 windows 예제. 동작은 common/Apiary.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StripDays thumb={thumb} />;
}
