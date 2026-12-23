import { AppBar } from '../common/Shell';

/** 앱 바(mobile). 동작은 common/Shell.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <AppBar thumb={thumb} />;
}
