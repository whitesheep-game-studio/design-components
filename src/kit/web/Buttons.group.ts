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
      description: '주 동작과 보조 동작을 구분한다.',
      behavior: ['저장 후 중복 실행을 막는다.', '초기화하면 다시 저장할 수 있다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '40px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '버튼 컴포넌트를 만들어 주세요. 주 동작과 보조 동작을 구분한다.',
      source: 'web/Buttons.tsx',
      Demo: Buttons,
    },
    {
      id: 'text-input',
      name: '텍스트 입력 · 텍스트 영역',
      english: 'Text Input',
      description: '짧은 제목과 긴 본문을 받는다.',
      behavior: ['본문에서 줄바꿈을 허용한다.', '200자까지 입력한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '40px' },
      ],
      a11y: [
        '입력 목적을 레이블로 알린다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '텍스트 입력 · 텍스트 영역 컴포넌트를 만들어 주세요. 짧은 제목과 긴 본문을 받는다.',
      source: 'web/TextInput.tsx',
      Demo: TextInput,
    },
    {
      id: 'select',
      name: '셀렉트',
      english: 'Select',
      description: '문의 대상을 선택한다.',
      behavior: ['목록을 열어 한 항목을 고른다.', '선택한 값을 유지한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '칸 높이', value: '44px' },
        { label: '목록 줄 높이', value: '40px' },
      ],
      a11y: [
        '읽기 순서가 시각적 순서와 맞아야 한다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '셀렉트 컴포넌트를 만들어 주세요. 문의 대상을 선택한다.',
      source: 'web/Select.tsx',
      Demo: Select,
    },
    {
      id: 'choices',
      name: '체크박스 · 라디오',
      english: 'Choices',
      description: '관심사와 수신 주기를 정한다.',
      behavior: ['관심사는 중복 선택한다.', '주기는 하나만 선택한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '40px' },
      ],
      a11y: [
        '입력 목적을 레이블로 알린다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '체크박스 · 라디오 컴포넌트를 만들어 주세요. 관심사와 수신 주기를 정한다.',
      source: 'web/Choices.tsx',
      Demo: Choices,
    },
    {
      id: 'date-input',
      name: '날짜 입력 · 달력',
      english: 'Date Input',
      description: '발행일을 입력한다.',
      behavior: ['브라우저 달력을 사용한다.', '선택한 날짜를 ISO 형식으로 확인한다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '40px' },
      ],
      a11y: [
        '입력 목적을 레이블로 알린다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '날짜 입력 · 달력 컴포넌트를 만들어 주세요. 발행일을 입력한다.',
      source: 'web/DateInput.tsx',
      Demo: DateInput,
    },
    {
      id: 'file-upload',
      name: '파일 업로드',
      english: 'File Upload',
      description: '첨부할 이미지 파일을 확인한다.',
      behavior: ['파일명과 크기를 표시한다.', '예제는 서버에 전송하지 않는다.'],
      specs: [
        { label: '기본 간격', value: '12px' },
        { label: '기본 버튼 최소 높이', value: '40px' },
      ],
      a11y: [
        '입력 목적을 레이블로 알린다.',
        '밝은 테마와 어두운 테마에서 글자와 초점 표시를 구분할 수 있게 한다.',
      ],
      prompt: '파일 업로드 컴포넌트를 만들어 주세요. 첨부할 이미지 파일을 확인한다.',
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
