import type { KitGroup } from '../types';
import { Demo as Disclosure } from './Disclosure';
import { Demo as DataTable } from './DataTable';
import { Demo as StructuredList } from './StructuredList';
import { Demo as Tags } from './Tags';
import { Demo as Pagination } from './Pagination';
export default {
  platform: 'web',
  group: '콘텐츠',
  order: 2,
  items: [
    {
      id: 'disclosure',
      name: '디스클로저',
      english: 'Disclosure',
      description: '꼭 읽지 않아도 되는 설명 하나를 접어 둔다. 접는 것이 여러 개면 아코디언을 쓴다.',
      behavior: ['버튼 이름은 펼치면 나올 내용으로 쓴다.', '펼쳐도 버튼은 제자리에 있다.', '꼭 알아야 하는 내용은 접지 않는다.'],
      specs: [{ value: '40', label: '버튼 높이' }, { value: '1', label: '접는 내용 수' }],
      a11y: ['버튼에 aria-expanded와 aria-controls를 단다.', '접힌 내용은 hidden이라 읽히지도 초점을 받지도 않는다.'],
      prompt: '앱 소개 카드: "지원하는 언어" 버튼을 누르면 아래에 설명 두 문장이 펼쳐짐.',
      source: 'web/Disclosure.tsx',
      Demo: Disclosure,
    },
    {
      id: 'data-table',
      name: '표',
      english: 'Data Table',
      description: '여러 항목을 같은 열로 비교하고 정렬·선택한다. 숫자 열은 오른쪽 정렬.',
      behavior: [
        '머리글을 누르면 정렬, 다시 누르면 방향 전환.',
        '행 체크박스로 여러 행 선택, 머리글 체크는 모두 선택.',
        '선택 개수와 일괄 동작을 표 위에 둔다.',
      ],
      specs: [
        { value: '44', label: '행 높이' },
        { value: '오른쪽', label: '숫자 정렬' },
      ],
      a11y: ['th scope와 aria-sort.', '체크박스마다 행 이름이 담긴 라벨.'],
      prompt: '12월 작업 시간 표: 이름·팀·시간·상태 열, 시간 내림차순, 행 체크 선택과 선택 해제.',
      board: '데이터 표',
      source: 'web/DataTable.tsx',
      Demo: DataTable,
    },
    {
      id: 'structured-list',
      name: '구조화 목록',
      english: 'Structured List',
      description: '한 가지 대상의 이름과 값을 짝지어 읽는 목록. 여러 건을 견줄 때는 표를 쓴다.',
      behavior: ['이름 칸 너비를 맞춰 값이 한 줄로 선다.', '긴 값은 자르지 않고 다음 줄로 넘긴다.', '값이 없으면 빈칸 대신 없다고 적는다.'],
      specs: [{ value: '30%', label: '이름 칸 너비' }, { value: '12', label: '줄 위아래 여백' }],
      a11y: ['dl·dt·dd로 이름과 값을 잇는다.', '누를 수 없는 줄은 누를 수 있어 보이지 않게 한다.'],
      prompt: '서비스 정보: 서비스·분류·지원 환경·학습 기록 네 줄, 이름 30% 너비, 긴 값은 줄바꿈.',
      source: 'web/StructuredList.tsx',
      Demo: StructuredList,
    },
    {
      id: 'tags',
      name: '태그 · 배지',
      english: 'Tags',
      description: '입력한 값을 태그로 모으고 지우기 버튼·Backspace로 지운다. 아래 카드는 읽기 전용 분류 태그.',
      behavior: ['Enter·쉼표로 추가, 같은 태그는 한 번만.', '빈 입력에서 Backspace는 마지막 태그를 지운다.', '결과 거르기에는 필터 칩을 쓴다.'],
      specs: [
        {
          value: '28',
          label: '태그 높이',
        },
        {
          value: 'Enter / ,',
          label: '추가 키',
        },
      ],
      a11y: ['지우기 버튼에 "디자인 태그 지우기"처럼 이름.', '태그 묶음은 목록(ul)으로.'],
      prompt: '문서 태그 입력: 디자인·모바일·접근성 태그, Enter로 추가, × 지우기, 카드에 분류 태그와 "검토 중" 상태.',
      board: '태그',
      source: 'web/Tags.tsx',
      Demo: Tags,
    },
    {
      id: 'pagination',
      name: '페이지네이션',
      english: 'Pagination',
      description: '긴 결과 목록을 쪽으로 나눠 위치를 알리고 이동한다. 전체 개수를 함께 보인다.',
      behavior: ['현재 쪽 앞뒤와 처음·끝만 보이고 나머지는 … 로 줄인다.', '쪽을 바꾸면 목록 제목으로 초점을 옮긴다.', '첫·끝 쪽에서는 이전·다음을 끈다.'],
      specs: [
        {
          value: '20',
          label: '쪽당 개수',
        },
        {
          value: '1–20 / 248',
          label: '전체 개수 표시',
        },
      ],
      a11y: ['nav aria-label="페이지", 현재 쪽 aria-current="page".', '이전·다음에 글자 이름.'],
      prompt: '검색 결과 248개를 20개씩: "41–60 / 248" 제목, 1 … 2 3 4 … 13 쪽 번호.',
      board: '페이지네이션',
      source: 'web/Pagination.tsx',
      Demo: Pagination,
    },
  ],
} satisfies KitGroup;
