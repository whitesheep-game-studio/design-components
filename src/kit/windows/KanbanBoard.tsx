import { KanbanBoard } from '../common/Work';

/** WSDS 1.3.0 Kanban board 명세의 windows 예제. 동작은 common/Work.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <KanbanBoard thumb={thumb} />;
}
