import { AddressChange } from '../common/Moving';

/** 주소 바꿀 곳(Address change list)의 macos 예제. 동작은 common/Moving.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AddressChange thumb={thumb} />;
}
