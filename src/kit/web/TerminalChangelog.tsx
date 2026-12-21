import { Shell, Changelog } from './Terminal';

/** 번외 스타일: 터미널. 규칙은 design-system docs/04-patterns/terminal-style.md. */
export function Demo(_: { thumb?: boolean } = {}) {
  return (
    <Shell>
      <Changelog />
    </Shell>
  );
}
