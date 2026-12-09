import type { KitGroup } from '../types';
import { Demo as AccordionDemo } from './Accordion';

export default {
  platform: 'web',
  group: '콘텐츠',
  order: 2,
  items: [
    {
      id: 'accordion',
      name: '아코디언',
      english: 'Accordion',
      description: '제목을 누르면 내용이 펼쳐지는 목록. 자주 묻는 질문처럼 긴 내용을 한 화면에 접어 둔다.',
      behavior: [
        '제목 줄 전체가 버튼이다. 누르면 펼치고 다시 누르면 접는다.',
        '기본은 하나만 펼치고, multiple 을 주면 여러 개를 함께 펼친다.',
        '펼침은 250ms 로 높이가 늘고 화살표가 180° 돈다.',
        '접힌 내용에는 초점이 닿지 않는다.',
      ],
      specs: [
        { value: '60', label: '제목 줄 높이' },
        { value: '17', label: '제목 글자' },
        { value: '250ms', label: '펼침' },
        { value: '68ch', label: '본문 폭' },
      ],
      a11y: [
        '제목은 문서 제목 단계(h2~h4) 안의 button 으로 두고 aria-expanded 로 상태를 알린다.',
        '버튼과 내용을 aria-controls · aria-labelledby 로 잇는다.',
        '색만으로 구분하지 않도록 화살표 방향이 함께 바뀐다.',
      ],
      variants: ['하나만 펼침', '여러 개 펼침', '모두 펼치기', '테두리형', '아이콘 왼쪽'],
      prompt: '자주 묻는 질문을 아코디언으로: 한 번에 하나만 펼침, 제목 줄 전체가 버튼(aria-expanded), 오른쪽 ∨ 화살표가 펼치면 180° 회전, 높이 250ms ease-out.',
      board: '아코디언',
      source: 'web/Accordion.tsx',
      Demo: AccordionDemo,
    },
  ],
} satisfies KitGroup;
