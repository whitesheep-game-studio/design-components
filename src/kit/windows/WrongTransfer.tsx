import { WrongTransfer } from '../common/Bank';

/** 잘못 보낸 돈 돌려받기(Wrong transfer)의 windows 예제. 동작은 common/Bank.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WrongTransfer thumb={thumb} />;
}
