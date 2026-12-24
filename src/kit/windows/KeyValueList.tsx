import { KeyValueList } from '../common/Actions';

/** 이름과 값 목록(Key-value list)의 windows 예제. 동작은 common/Actions.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <KeyValueList thumb={thumb} />;
}
