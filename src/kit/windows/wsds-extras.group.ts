import type { KitGroup } from '../types';
import { Demo as CoachmarkDemo } from './Coachmark';
import { Demo as FileUploadDemo } from './FileUpload';
import { Demo as RatingControlDemo } from './RatingControl';
import { Demo as OtpInputDemo } from './OtpInput';
import { Demo as NumberBoxDemo } from './NumberBox';

// WSDS 0.1.9 명세와 컴포넌트 선택 가이드에 맞춘 묶음.
export default {
  platform: 'windows',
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
      source: 'windows/Coachmark.tsx',
      Demo: CoachmarkDemo,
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
      source: 'windows/FileUpload.tsx',
      Demo: FileUploadDemo,
    },
    {
      id: 'rating-control',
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
      source: 'windows/RatingControl.tsx',
      Demo: RatingControlDemo,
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
      source: 'windows/OtpInput.tsx',
      Demo: OtpInputDemo,
    },
    {
      id: 'number-box',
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
      source: 'windows/NumberBox.tsx',
      Demo: NumberBoxDemo,
    },
  ],
} satisfies KitGroup;
