import type { KitGroup } from '../types';
import { Demo as CoachmarkDemo } from './Coachmark';
import { Demo as LongPressMenuDemo } from './LongPressMenu';
import { Demo as FileUploadDemo } from './FileUpload';

// WSDS 0.1.9 명세와 컴포넌트 선택 가이드에 맞춘 묶음.
export default {
  platform: 'mobile',
  group: '안내 · 입력 · 계층',
  order: 21,
  items: [
    {
      id: 'coachmark',
      name: '코치마크',
      english: 'Coachmark',
      description: '새로 옮겨진 기능을 처음 한 번만 가리켜 안내한다. 3단계 이하, 건너뛰기 항상.',
      behavior: ['그 기능에 처음 닿았을 때 한 번만 보인다.', '건너뛰기·Esc·대상 누르기로 끝나고 다시 보이지 않는다.', '한 화면에 하나만.'],
      specs: [
        {
          value: '3',
          label: '최대 단계',
        },
        {
          value: '1회',
          label: '표시 횟수',
        },
      ],
      a11y: ['비모달 dialog, 열리면 말풍선에 초점.', '강조는 테두리 두께로도 보인다.'],
      prompt: '필터 버튼을 가리키는 코치마크: "필터가 여기로 옮겨졌어요", 1/2 단계, 건너뛰기·다음.',
      board: '코치마크',
      source: 'mobile/Coachmark.tsx',
      Demo: CoachmarkDemo,
    },
    {
      id: 'long-press-menu',
      name: '컨텍스트 메뉴',
      english: 'Context menu',
      description: '항목에서 오른쪽 클릭·Shift+F10·길게 누르기로 동작을 띄운다. 같은 동작은 행의 ⋯ 버튼에도 있다.',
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
      a11y: ['role menu/menuitem, aria-keyshortcuts.', 'Shift+F10·메뉴 키로 열기.'],
      prompt: '파일 목록 오른쪽 클릭 메뉴: 열기·이름 바꾸기·복사 / 삭제(빨강), 단축키 표시, 행 ⋯ 버튼에도 같은 동작.',
      board: '컨텍스트 메뉴',
      source: 'mobile/LongPressMenu.tsx',
      Demo: LongPressMenuDemo,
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
      source: 'mobile/FileUpload.tsx',
      Demo: FileUploadDemo,
    },
  ],
} satisfies KitGroup;
