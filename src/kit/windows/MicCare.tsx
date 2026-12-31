import { MicCare } from '../common/SongRoom';

/** 마이크 닦기(Mic care)의 windows 예제. 동작은 common/SongRoom.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MicCare thumb={thumb} />;
}
