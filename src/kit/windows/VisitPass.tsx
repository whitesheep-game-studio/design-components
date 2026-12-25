import { VisitPass } from '../common/Salon';

/** 횟수권(Visit pass)의 windows 예제. 동작은 common/Salon.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VisitPass thumb={thumb} />;
}
