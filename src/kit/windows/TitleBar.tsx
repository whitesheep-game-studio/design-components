import { TitleBar } from '../common/Shell';

/** 제목 표시줄 · 창 컨트롤(windows). 동작은 common/Shell.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <TitleBar thumb={thumb} />;
}
