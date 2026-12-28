import { WornMoney } from '../common/Bank';

/** 찢어진 돈 바꾸기(Worn money)의 windows 예제. 동작은 common/Bank.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <WornMoney thumb={thumb} />;
}
