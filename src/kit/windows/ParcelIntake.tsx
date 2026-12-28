import { ParcelIntake } from '../common/Post';

/** 소포 접수하기(Parcel intake)의 windows 예제. 동작은 common/Post.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ParcelIntake thumb={thumb} />;
}
