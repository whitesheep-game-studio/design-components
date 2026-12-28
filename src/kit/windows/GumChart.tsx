import { GumChart } from '../common/Dental';

/** 잇몸 깊이 재기(Gum chart)의 windows 예제. 동작은 common/Dental.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <GumChart thumb={thumb} />;
}
