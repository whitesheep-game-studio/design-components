import { FormBuilder } from '../common/Survey';

/** 양식 만들기(Form builder)의 windows 예제. 동작은 common/Survey.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <FormBuilder thumb={thumb} />;
}
