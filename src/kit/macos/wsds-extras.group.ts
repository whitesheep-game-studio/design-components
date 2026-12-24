import type { KitGroup } from '../types';
import { Demo as ContextMenuDemo } from './ContextMenu';
import { Demo as FileUploadDemo } from './FileUpload';
import { Demo as RatingDemo } from './Rating';
import { Demo as OutlineViewDemo } from './OutlineView';
import { Demo as StepperDemo } from './Stepper';
import { Demo as OtpInputDemo } from './OtpInput';

// WSDS 0.1.9 명세와 컴포넌트 선택 가이드에 맞춘 묶음.
export default {
  platform: 'macos',
  group: '안내 · 입력 · 계층',
  order: 21,
  items: [
    {
      id: 'context-menu',
      name: '컨텍스트 메뉴',
      english: 'Context menu',
      description: '항목에서 Control 클릭이나 두 손가락 클릭으로 동작을 띄운다. 같은 동작은 행의 ⋯ 버튼에도 있다.',
      behavior: ['포인터 위치에 열고 넘치면 안쪽으로.', '화살표 이동, Esc로 닫고 초점 복귀.', '위험 동작은 구분선 아래 맨 끝.'],
      specs: [
        {
          value: '1단계',
          label: '하위 메뉴',
        },
        {
          value: '500ms',
          label: '길게 누르기',
        },
      ],
      a11y: ['role menu/menuitem, aria-keyshortcuts.', '행의 ⋯ 버튼으로 키보드에서도 열기.'],
      prompt: '파일 목록 오른쪽 클릭 메뉴: 열기·이름 바꾸기·복사 / 삭제(빨강), 단축키 표시, 행 ⋯ 버튼에도 같은 동작.',
      board: '컨텍스트 메뉴',
      source: 'macos/ContextMenu.tsx',
      Demo: ContextMenuDemo,
    },
    {
      id: 'file-upload',
      name: '파일 업로드',
      english: 'File upload',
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
      source: 'macos/FileUpload.tsx',
      Demo: FileUploadDemo,
    },
    {
      id: 'rating',
      name: '별점',
      english: 'Rating',
      description: '평균 평점(반 별·숫자·리뷰 수)과 별 5개 입력. 고르면 뜻을 글자로 보인다.',
      behavior: ['별 하나가 누를 대상(48).', '같은 별을 다시 눌러도 지우지 않는다(지우기 버튼 따로).', '표시형은 숫자와 개수를 함께.'],
      specs: [
        {
          value: '5',
          label: '별 개수',
        },
        {
          value: '48',
          label: '입력 별 크기',
        },
      ],
      a11y: ['입력형은 radio 그룹("별 4개").', '표시형은 "5점 만점에 4.5점, 리뷰 128개".'],
      prompt: '학습 평가: 평균 4.5(반 별)·리뷰 128, 아래 별 5개 입력과 "좋아요" 문구.',
      board: '별점',
      source: 'macos/Rating.tsx',
      Demo: RatingDemo,
    },
    {
      id: 'outline-view',
      name: '트리',
      english: 'Tree view',
      description: '폴더 계층을 펼치고 접으며 탐색한다. 화살표는 펼침, 행은 선택.',
      behavior: ['오른쪽 키 펼침/첫 하위, 왼쪽 키 접기/부모.', '선택한 노드의 상위는 펼친 채 유지.', '선택 경로를 아래에 보인다.'],
      specs: [
        {
          value: '20',
          label: '단계 들여쓰기',
        },
        {
          value: '3+',
          label: '권장 계층',
        },
      ],
      a11y: ['role tree/treeitem, aria-level·expanded·selected.', 'Home·End, Enter로 선택.'],
      prompt: '폴더 트리: 디자인 › 앱 리뉴얼 › 설정 화면 선택, 개발·메모 폴더, 키보드 탐색.',
      board: '트리',
      source: 'macos/OutlineView.tsx',
      Demo: OutlineViewDemo,
    },
    {
      id: 'stepper',
      name: '숫자 입력',
      english: 'Number field',
      description: '− 값 + 와 직접 입력. 범위를 벗어나면 떠날 때 알리고, 끝값에서 버튼을 끈다.',
      behavior: ['버튼은 5분, 화살표 키 1분, Page Up·Down 10분.', '범위 밖 값은 조용히 바꾸지 않고 오류로 알린다.', '단위는 칸 밖에.'],
      specs: [
        {
          value: '5~60',
          label: '범위',
        },
        {
          value: '5',
          label: '버튼 단계',
        },
      ],
      a11y: ['inputmode numeric과 라벨.', '버튼 이름 "집중 시간 줄이기".'],
      prompt: '집중 시간 숫자 입력: − 25 분 +, 5~60분, 범위 오류 문장.',
      board: '숫자 입력',
      source: 'macos/Stepper.tsx',
      Demo: StepperDemo,
    },
    {
      id: 'otp-input',
      name: '인증번호 입력',
      english: 'OTP input',
      description: '실제 입력은 한 칸이고 6칸 모양으로 나눠 그린다. 다 채우면 자동 확인, 틀리면 비우고 다시.',
      behavior: ['붙여넣기·문자 자동 채우기가 된다.', '마지막 자리에서 자동 확인.', '다시 보내기는 30초 뒤 활성.'],
      specs: [
        {
          value: '6',
          label: '자리',
        },
        {
          value: '30초',
          label: '재전송 대기',
        },
      ],
      a11y: ['input 하나, autocomplete=one-time-code.', '칸 모양은 보조기술에서 숨김.'],
      prompt: '휴대폰 인증 6자리: 보낸 번호 일부와 바꾸기, 칸 모양 입력, 틀리면 오류 문장, 30초 후 다시 보내기.',
      board: '인증번호',
      source: 'macos/OtpInput.tsx',
      Demo: OtpInputDemo,
    },
  ],
} satisfies KitGroup;
