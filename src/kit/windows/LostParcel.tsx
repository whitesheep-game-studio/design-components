import { LostParcel } from '../common/Post';

/** 없어지거나 깨진 소포(Lost parcel)의 windows 예제. 동작은 common/Post.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LostParcel thumb={thumb} />;
}
