import { LaminateSheet } from '../common/Stationery';

/** 코팅하기(Laminate sheet)의 windows 예제. 동작은 common/Stationery.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LaminateSheet thumb={thumb} />;
}
