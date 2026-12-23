import type { KitGroup } from '../types';
import { Demo as Buttons } from './Buttons';
import { Demo as TextInput } from './TextInput';
import { Demo as Select } from './Select';
import { Demo as Choices } from './Choices';
import { Demo as DateInput } from './DateInput';
import { Demo as FileUpload } from './FileUpload';
import { Demo as Combobox } from './Combobox';
export default {
  platform: 'web',
  group: '입력',
  order: 3,
  items: [
    {
      id: 'buttons',
      name: '버튼',
      english: 'Buttons',
      description: '할 일을 중요한 순서대로 채움·옅은 채움·테두리·글자만으로 나눈다. 채운 버튼은 한 묶음에 하나다.',
      behavior: ['저장하는 동안 크기는 그대로 두고 다시 눌리지 않게 한다.', '지우는 일은 위험 색을 쓰고 주 동작과 떨어뜨린다.', '누를 수 없는 버튼 옆에는 까닭을 적는다.'],
      specs: [{ value: '40', label: '높이' }, { value: '1', label: '한 묶음의 채운 버튼' }, { value: '18', label: '아이콘' }],
      a11y: ['저장 중에는 초점을 잃지 않게 disabled 대신 aria-disabled를 쓴다.', '저장 결과를 role="status"로 읽어 준다.'],
      variants: ['채움', '옅은 채움', '테두리', '글자', '위험'],
      prompt: '버튼 묶음: 저장(채움)·처음으로(옅은 채움)·미리 보기(테두리)·취소(글자), 저장 중에는 폭을 유지한 채 회전 표시.',
      source: 'web/Buttons.tsx',
      Demo: Buttons,
    },
    {
      id: 'text-input',
      name: '텍스트 입력 · 텍스트 영역',
      english: 'Text Input',
      description: '라벨이 늘 위에 보이는 한 줄 입력과 글자 수가 있는 여러 줄 입력. 오류는 칸 바로 아래에 문장으로 보인다.',
      behavior: [
        '오류는 칸을 떠날 때·제출 때 검사하고 고치는 즉시 지운다.',
        '입력 종류에 맞는 키보드와 자동완성 속성을 준다.',
        '비밀번호는 보기 전환 아이콘 버튼을 둔다.',
        '글자 수 제한은 자르지 않고 넘친 만큼 알린다.',
      ],
      specs: [
        {
          value: '항상',
          label: '라벨 표시',
        },
        {
          value: 'blur',
          label: '검사 시점',
        },
        {
          value: '120',
          label: '예시 글자 한도',
        },
      ],
      a11y: ['label 연결, 오류·도움말은 aria-describedby, 오류 시 aria-invalid.', '오류는 색과 아이콘·문장을 함께 쓴다.'],
      prompt: '문의 폼: 이름·이메일(형식 오류 인라인)·비밀번호(보기 전환)·문의 내용(120자 카운터)과 보내기 버튼.',
      board: '텍스트 입력',
      source: 'web/TextInput.tsx',
      Demo: TextInput,
    },
    {
      id: 'select',
      name: '셀렉트',
      english: 'Select',
      description: '정해진 항목 네다섯 개 가운데 하나를 고르는 칸. 고른 값에 따라 아래 도움말이 바뀐다.',
      behavior: ['고르면 바로 칸에 보인다.', '두세 개면 라디오, 열 개가 넘으면 찾아 고르는 칸을 쓴다.', '순서는 자주 쓰는 것부터, 기타는 맨 끝에 둔다.'],
      specs: [{ value: '44', label: '칸 높이' }, { value: '40', label: '목록 줄 높이' }, { value: '4', label: '항목 수' }],
      a11y: ['브라우저 기본 select라서 글자 키와 화살표로 고를 수 있다.', '도움말을 aria-describedby로 잇는다.'],
      prompt: '문의 종류 셀렉트: 게임·학습 앱·결제와 환불·기타, 고른 종류에 맞는 도움말 한 줄.',
      source: 'web/Select.tsx',
      Demo: Select,
    },
    {
      id: 'choices',
      name: '체크박스 · 라디오',
      english: 'Choices',
      description: '고른 뒤 제출할 때 반영하는 여러 개 선택(체크박스)과 하나 선택(라디오).',
      behavior: ['2~7개는 모두 펼쳐 보인다.', '모두 선택은 일부만 골랐을 때 중간 상태를 보인다.', '필수 동의를 빠뜨리면 제출 시 오류 문구를 보인다.'],
      specs: [
        {
          value: '40',
          label: '컨트롤 높이',
        },
        {
          value: '18',
          label: '상자',
        },
      ],
      a11y: ['fieldset과 legend로 묶는다.', '라디오 묶음은 화살표로 이동한다.', '오류는 aria-invalid와 aria-describedby로 잇는다.'],
      variants: ['체크박스', '중간 상태', '라디오', '오류'],
      prompt: '배송 옵션 폼: 추가 재료 체크박스(모두 선택 포함), 배송 방법 라디오, 필수 동의 체크박스, fieldset/legend.',
      board: '체크박스 · 라디오',
      source: 'web/Choices.tsx',
      Demo: Choices,
    },
    {
      id: 'date-input',
      name: '날짜 입력 · 달력',
      english: 'Date Input',
      description: '직접 입력과 달력 선택을 함께 제공한다. 고를 수 없는 날짜는 비활성화한다.',
      behavior: [
        '입력 형식이 틀리거나 범위 밖이면 이유를 보인다.',
        '달력은 화살표(일·주), PageUp/Down(달), Home/End(주 처음·끝)로 이동한다.',
        '고르면 닫히고 입력 칸에 값을 넣는다.',
      ],
      specs: [
        {
          value: '40',
          label: '컨트롤 높이',
        },
        {
          value: '7×6',
          label: '달력 칸',
        },
      ],
      a11y: ['달력은 role="dialog" 안의 grid.', '날짜 버튼은 연·월·일 전체와 오늘 여부를 읽어 준다.'],
      variants: ['팝오버', '바텀 시트'],
      prompt: '예약일 선택: YYYY-MM-DD 입력+달력 버튼, 오늘~3개월 뒤만 선택, 화살표 이동, 고르면 닫힘.',
      board: '날짜 선택',
      source: 'web/DateInput.tsx',
      Demo: DateInput,
    },
    {
      id: 'file-upload',
      name: '파일 업로드',
      english: 'File Upload',
      description: '허용 형식·크기를 먼저 보이고, 파일마다 진행·오류·삭제를 보인다.',
      behavior: ['형식·크기 오류는 그 파일 줄에서만 알린다.', '버튼이 기본, 끌어 놓기는 데스크톱 보조.', '올린 뒤 제출 전까지 삭제 가능.'],
      specs: [
        {
          value: '10MB',
          label: '예시 최대 크기',
        },
        {
          value: '파일별',
          label: '진행 표시',
        },
      ],
      a11y: ['실제 버튼과 input file 연결.', '진행·오류는 aria-live polite.'],
      prompt: '증빙 파일 업로드: PDF·JPG·PNG 10MB 안내, 파일 선택 버튼 + 끌어 놓기, 파일별 진행·HEIC 형식 오류·삭제.',
      board: '파일 업로드',
      source: 'web/FileUpload.tsx',
      Demo: FileUpload,
    },
    {
      id: 'combobox',
      name: '콤보박스',
      english: 'Combobox',
      description: '검색어를 자동 완성한다.',
      behavior: ['목록에서 제안을 고른다.', '목록에 없는 값도 허용한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '칸 높이', value: '44px' },
        { label: '목록 줄 높이', value: '40px' },
      ],
      a11y: [
        '입력 목적을 레이블로 알린다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '콤보박스 컴포넌트를 만들어 주세요. 검색어를 자동 완성한다.',
      source: 'web/Combobox.tsx',
      Demo: Combobox,
    },
  ],
} satisfies KitGroup;
