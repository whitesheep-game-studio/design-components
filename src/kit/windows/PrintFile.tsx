import { PrintFile } from '../common/PrintShop';

/** 받은 파일 보기(Print file)의 windows 예제. 동작은 common/PrintShop.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <PrintFile thumb={thumb} />;
}
