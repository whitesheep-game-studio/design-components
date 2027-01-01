import { BindingSet } from '../common/SkiResort';

/** 바인딩 맞추기(Binding set)의 windows 예제. 동작은 common/SkiResort.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BindingSet thumb={thumb} />;
}
