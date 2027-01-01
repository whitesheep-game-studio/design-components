import { ColicWatch } from '../common/Riding';

/** 배앓이 보기(Colic watch)의 windows 예제. 동작은 common/Riding.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ColicWatch thumb={thumb} />;
}
