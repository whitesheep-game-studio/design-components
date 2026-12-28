import { ClassPhotoCheck } from '../common/Daycare';

/** 반 사진 보내기 전 확인(Class photo check)의 windows 예제. 동작은 common/Daycare.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ClassPhotoCheck thumb={thumb} />;
}
