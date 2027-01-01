import { VisitorWash } from '../common/PostnatalCare';

/** 면회 손님 손 씻기(Visitor wash)의 windows 예제. 동작은 common/PostnatalCare.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <VisitorWash thumb={thumb} />;
}
