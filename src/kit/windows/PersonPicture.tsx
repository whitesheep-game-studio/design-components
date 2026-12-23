import { AvatarDemo } from '../common/Display';

/** WSDS Avatar 명세의 windows 예제. 동작은 common/Display.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <AvatarDemo thumb={thumb} />;
}
