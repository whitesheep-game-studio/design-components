import { ListenLines } from '../common/Lang';

/** 문장마다 듣기(Line-by-line listening)의 windows 예제. 동작은 common/Lang.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ListenLines thumb={thumb} />;
}
