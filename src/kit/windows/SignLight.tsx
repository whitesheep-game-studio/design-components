import { SignLight } from '../common/SignShop';

/** 불 켜지는 간판 잇기(Sign light)의 windows 예제. 동작은 common/SignShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <SignLight thumb={thumb} />;
}
