import { Preferences } from '../common/Basics';

/** 설정 창(macos). 동작은 common/Basics.tsx 에 있다. */
export function Demo(_: { thumb?: boolean } = {}) {
  return <Preferences />;
}
