import { HeldMail } from '../common/Post';

/** 맡아 둔 우편 찾아 주기(Held mail)의 windows 예제. 동작은 common/Post.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HeldMail thumb={thumb} />;
}
