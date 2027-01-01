import { FormLine } from '../common/Taekwondo';

/** 품새 길 보기(Form line)의 windows 예제. 동작은 common/Taekwondo.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FormLine thumb={thumb} />;
}
