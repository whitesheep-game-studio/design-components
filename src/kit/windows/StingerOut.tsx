import { StingerOut } from '../common/Apiary';

/** 벌침 빼기(Stinger out)의 windows 예제. 동작은 common/Apiary.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StingerOut thumb={thumb} />;
}
