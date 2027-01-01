import { VanLast } from '../common/Taekwondo';

/** 차에 남은 아이 보기(Van last)의 windows 예제. 동작은 common/Taekwondo.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VanLast thumb={thumb} />;
}
