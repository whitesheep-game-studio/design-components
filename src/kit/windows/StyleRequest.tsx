import { StyleRequest } from '../common/Salon';

/** 원하는 모양 보여주기(Style request)의 windows 예제. 동작은 common/Salon.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <StyleRequest thumb={thumb} />;
}
