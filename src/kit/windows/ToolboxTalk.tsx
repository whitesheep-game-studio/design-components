import { ToolboxTalk } from '../common/Site';

/** 일하기 전 이야기(Toolbox talk)의 windows 예제. 동작은 common/Site.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ToolboxTalk thumb={thumb} />;
}
