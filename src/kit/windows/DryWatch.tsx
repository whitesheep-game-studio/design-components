import { DryWatch } from '../common/Groomshop';

/** 털 말리기 지켜보기(Dry watch)의 windows 예제. 동작은 common/Groomshop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <DryWatch thumb={thumb} />;
}
