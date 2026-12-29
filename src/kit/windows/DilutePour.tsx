import { DilutePour } from '../common/Cleaning';

/** 세제 묽히기(Dilute pour)의 windows 예제. 동작은 common/Cleaning.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DilutePour thumb={thumb} />;
}
