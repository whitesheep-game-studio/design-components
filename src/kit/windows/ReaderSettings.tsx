import { ReaderSettings } from '../common/Library';

/** 글자 보기 설정(Reader settings)의 windows 예제. 동작은 common/Library.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ReaderSettings thumb={thumb} />;
}
