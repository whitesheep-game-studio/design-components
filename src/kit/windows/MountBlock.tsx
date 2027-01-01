import { MountBlock } from '../common/Riding';

/** 발판에서 태우기(Mount block)의 windows 예제. 동작은 common/Riding.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <MountBlock thumb={thumb} />;
}
