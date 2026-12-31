import { BathFaint } from '../common/Bathhouse';

/** 탕에서 쓰러진 사람(Bath faint)의 windows 예제. 동작은 common/Bathhouse.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <BathFaint thumb={thumb} />;
}
