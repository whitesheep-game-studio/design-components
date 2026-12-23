import { Dialog } from '../common/Basics';

/** 모달(web). 동작은 common/Basics.tsx 에 있다. */
export function Demo({ thumb }: { thumb?: boolean } = {}) {
  return <Dialog thumb={thumb} opener="소식 받기" title="새 소식을 메일로 받을까요?" text="한 달에 한 번, 업데이트와 새 게임 소식을 보내요. 언제든 그만 받을 수 있어요." choices={[{ label: '메일로 받기', done: '다음 소식부터 메일로 보내요.' }]} />;
}
