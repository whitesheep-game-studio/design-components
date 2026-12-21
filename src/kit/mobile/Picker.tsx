import { Picker } from '../common/Selection';

/** WSDS Select · Picker 명세의 mobile 예제. 동작은 common/Selection.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <Picker thumb={thumb} sheet />;
}
