import { ViewPreferences } from '../common/Sift';

/** 표 보기 설정(View preferences)의 windows 예제. 동작은 common/Sift.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ViewPreferences thumb={thumb} platform="windows" />;
}
