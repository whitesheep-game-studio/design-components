import { LooseHorse } from '../common/Riding';

/** 풀려난 말(Loose horse)의 windows 예제. 동작은 common/Riding.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <LooseHorse thumb={thumb} />;
}
