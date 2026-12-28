import { AddressRead } from '../common/Post';

/** 주소 맞춰 보기(Address read-back)의 windows 예제. 동작은 common/Post.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <AddressRead thumb={thumb} />;
}
