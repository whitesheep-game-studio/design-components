import { Accordion } from '../common/Structure';

/** WSDS 0.1.7 명세의 macos 예제. 동작은 common/Structure.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Accordion multiple />;
}
