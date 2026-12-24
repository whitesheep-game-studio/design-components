import { HelpPanel } from '../common/Assist';

/** 도움말 칸(Help panel)의 windows 예제. 동작은 common/Assist.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <HelpPanel thumb={thumb} platform="windows" />;
}
