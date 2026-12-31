import { StampText } from '../common/Stationery';

/** 도장 글자 확인(Stamp text)의 windows 예제. 동작은 common/Stationery.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StampText thumb={thumb} />;
}
