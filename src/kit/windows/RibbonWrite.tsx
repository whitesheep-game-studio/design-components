import { RibbonWrite } from '../common/Florist';

/** 리본 글씨 쓰기(Ribbon text)의 windows 예제. 동작은 common/Florist.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RibbonWrite thumb={thumb} />;
}
