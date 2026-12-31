import { ClothCare } from '../common/Bowling';

/** 당구대 천 손질(Cloth care)의 windows 예제. 동작은 common/Bowling.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ClothCare thumb={thumb} />;
}
