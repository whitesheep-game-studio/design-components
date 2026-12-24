import { RolePlay } from '../common/Lang';

/** 상황 대화 연습(Role play)의 windows 예제. 동작은 common/Lang.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <RolePlay thumb={thumb} />;
}
