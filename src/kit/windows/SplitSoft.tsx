import { SplitSoft } from '../common/Taekwondo';

/** 다리 벌리기(Split soft)의 windows 예제. 동작은 common/Taekwondo.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SplitSoft thumb={thumb} />;
}
