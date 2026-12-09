import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { Icon } from '../Icon';
import './Accordion.css';

export type AccordionItem = { id: string; title: string; content: ReactNode };
export type AccordionProps = {
  items: AccordionItem[];
  /** 여러 개를 동시에 펼칠 수 있게 한다. 기본은 하나만. */
  multiple?: boolean;
  /** 처음부터 펼쳐 둘 항목 id. */
  defaultOpen?: string[];
  /** 제목의 문서 제목 단계. 페이지 구조에 맞춘다. */
  headingLevel?: 2 | 3 | 4;
};

/** 제목을 누르면 내용이 펼쳐지는 목록. 긴 내용을 한 화면에 접어 둔다. */
export function Accordion({ items, multiple = false, defaultOpen = [], headingLevel = 3 }: AccordionProps) {
  const [open, setOpen] = useState<string[]>(defaultOpen);
  const baseId = useId();
  const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4';
  const toggle = (id: string) =>
    setOpen(current => (current.includes(id) ? current.filter(value => value !== id) : multiple ? [...current, id] : [id]));
  return (
    <div className="ww-accordion">
      {items.map(item => {
        const expanded = open.includes(item.id);
        return (
          <div key={item.id} className="ww-accordion-item" data-open={expanded}>
            <Heading className="ww-accordion-heading">
              <button id={`${baseId}-${item.id}-button`} aria-expanded={expanded} aria-controls={`${baseId}-${item.id}-panel`} onClick={() => toggle(item.id)}>
                <span>{item.title}</span>
                <Icon name="keyboard_arrow_down" />
              </button>
            </Heading>
            <div id={`${baseId}-${item.id}-panel`} className="ww-accordion-panel" role="region" aria-labelledby={`${baseId}-${item.id}-button`}>
              <div><div className="ww-accordion-content">{item.content}</div></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const faq: AccordionItem[] = [
  { id: 'offline', title: '인터넷 없이도 학습할 수 있나요?', content: <p>네. 한자 데이터는 앱에 들어 있어 오프라인에서도 검색·퀴즈·북마크를 모두 쓸 수 있습니다. 학습 기록은 기기에 저장됩니다.</p> },
  { id: 'ads', title: '광고를 끄려면 어떻게 하나요?', content: <p>설정의 「개발자 응원하기」에서 광고 제거를 구매하거나, 짧은 광고를 보고 24시간 동안 배너를 숨길 수 있습니다.</p> },
  { id: 'restore', title: '기기를 바꾸면 구매 내역은 어떻게 되나요?', content: <p>같은 스토어 계정으로 로그인한 뒤 「구매 복원」을 누르면 다시 적용됩니다.</p> },
  { id: 'report', title: '틀린 내용을 발견했어요.', content: <p>앱 정보의 「콘텐츠 오류 제보」에서 양식을 복사해 메일로 보내 주세요. 한자 ID 를 함께 적어 주시면 빨리 확인할 수 있습니다.</p> },
];

export function Demo() {
  return (
    <div style={{ maxWidth: 720, width: '100%', margin: '0 auto' }}>
      <h2 className="ww-h2" style={{ marginBottom: 16 }}>자주 묻는 질문</h2>
      <Accordion items={faq} defaultOpen={['offline']} />
    </div>
  );
}
