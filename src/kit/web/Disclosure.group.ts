import type { KitGroup } from '../types';
import { Demo as Disclosure } from './Disclosure';
import { Demo as DataTable } from './DataTable';
import { Demo as StructuredList } from './StructuredList';
import { Demo as Tags } from './Tags';
import { Demo as Pagination } from './Pagination';
import { Demo as CodeBlock } from './CodeBlock';
export default {
  platform: 'web',
  group: '콘텐츠',
  order: 2,
  items: [
    {
      id: 'disclosure',
      name: '디스클로저',
      english: 'Disclosure',
      description: '추가 정보를 펼친다.',
      behavior: ['요약은 항상 보인다.', '다시 누르면 접힌다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '40px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '디스클로저 컴포넌트를 만들어 주세요. 추가 정보를 펼친다.',
      source: 'web/Disclosure.tsx',
      Demo: Disclosure,
    },
    {
      id: 'data-table',
      name: '표',
      english: 'Data Table',
      description: '자료를 날짜순으로 비교한다.',
      behavior: ['날짜 제목으로 정렬을 뒤집는다.', '정렬 방향을 표시한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '40px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '표 컴포넌트를 만들어 주세요. 자료를 날짜순으로 비교한다.',
      source: 'web/DataTable.tsx',
      Demo: DataTable,
    },
    {
      id: 'structured-list',
      name: '구조화 목록',
      english: 'Structured List',
      description: '목록에서 이름과 값을 짝짓는다.',
      behavior: ['같은 순서로 정렬한다.', '긴 값은 다음 줄로 넘긴다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '40px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '구조화 목록 컴포넌트를 만들어 주세요. 목록에서 이름과 값을 짝짓는다.',
      source: 'web/StructuredList.tsx',
      Demo: StructuredList,
    },
    {
      id: 'tags',
      name: '태그 · 배지',
      english: 'Tags',
      description: '콘텐츠 분류를 표시한다.',
      behavior: ['선택한 태그만 제거한다.', '전체 태그를 복원한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '40px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '태그 · 배지 컴포넌트를 만들어 주세요. 콘텐츠 분류를 표시한다.',
      source: 'web/Tags.tsx',
      Demo: Tags,
    },
    {
      id: 'pagination',
      name: '페이지네이션',
      english: 'Pagination',
      description: '긴 목록을 페이지로 나눈다.',
      behavior: ['선택한 항목 하나만 강조한다.', '선택을 바꾸면 연결된 내용도 바뀐다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '40px' },
      ],
      a11y: [
        '선택 상태를 aria-pressed로 전달한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '페이지네이션 컴포넌트를 만들어 주세요. 긴 목록을 페이지로 나눈다.',
      source: 'web/Pagination.tsx',
      Demo: Pagination,
    },
    {
      id: 'code-block',
      name: '코드 블록 · 복사 버튼',
      english: 'Code Block',
      description: '개행을 유지해 코드를 복사한다.',
      behavior: ['복사 결과를 알린다.', '권한이 없으면 직접 선택한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '40px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '코드 블록 · 복사 버튼 컴포넌트를 만들어 주세요. 개행을 유지해 코드를 복사한다.',
      source: 'web/CodeBlock.tsx',
      Demo: CodeBlock,
    },
  ],
} satisfies KitGroup;
