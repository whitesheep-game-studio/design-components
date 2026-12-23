import { HelpPanel } from '../common/Shell';

/** 도움 패널(web). 동작은 common/Shell.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <HelpPanel thumb={thumb} />;
}
