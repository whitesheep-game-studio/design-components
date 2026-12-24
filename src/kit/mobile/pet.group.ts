import type { KitGroup } from '../types';
import { Demo as PetProfileDemo } from './PetProfile';
import { Demo as FeedingLogDemo } from './FeedingLog';
import { Demo as PortionGuideDemo } from './PortionGuide';
import { Demo as WalkTrackerDemo } from './WalkTracker';
import { Demo as FoodSafetyDemo } from './FoodSafety';
import { Demo as SitterNoteDemo } from './SitterNote';
import { Demo as LostPetDemo } from './LostPet';
import { Demo as AdoptionCardDemo } from './AdoptionCard';

// 반려동물: WSDS 1.16.0 명세 예제.
export default {
  platform: 'mobile',
  group: '반려동물',
  order: 54,
  items: [
    {
      id: "pet-profile",
      name: "반려동물 카드",
      english: "Pet profile",
      description: "함께 사는 동물의 조심할 것과 병원에 보일 것을 한 장에서 본다.",
      behavior: ["조심할 것을 이름 바로 아래에 둔다.", "등록번호는 뒤 네 자리만 보이고 누르면 모두 보인다.", "급할 때는 약, 몸무게, 병원만 큰 글자로 바꾸어 보인다.", "몸무게에는 잰 날을 붙인다.", "등록하지 않았으면 빈칸 대신 그렇게 쓴다."],
      specs: [{ value: "조심할 것", label: "맨 위에" }, { value: "뒤 네 자리", label: "등록번호" }],
      a11y: ["아이 고르기는 눌림 상태가 있는 버튼이다.", "급할 때로 바뀌면 제목으로 초점을 옮긴다.", "복사하지 못하면 그렇게 알린다."],
      prompt: "반려동물 카드(Pet profile): 아이 고르기, 이름과 종류와 나이, 꼭 알아 둘 것, 몸무게와 잰 날, 먹는 약, 가린 등록번호, 급할 때 보여 주기, 병원에 전화. 상태는 default, urgent, tag-hidden, tag-shown, not-registered, loading, empty, error. 조심할 것을 맨 위에 쓴다.",
      source: 'mobile/PetProfile.tsx',
      Demo: PetProfileDemo,
    },
    {
      id: "feeding-log",
      name: "밥 준 기록",
      english: "Feeding log",
      description: "함께 사는 사람끼리 밥을 두 번 주거나 거르지 않게 한다.",
      behavior: ["준 사람과 때를 끼니마다 쓴다.", "이미 준 끼니에 또 누르면 누가 언제 줬는지 말하고 한 번 더 묻는다.", "물을 때 처음 고른 답은 안 주는 쪽이다.", "끊긴 동안 적은 것은 이 기기에만 있다고 쓰고, 이어지면 보낸다.", "적은 것은 바로 되돌릴 수 있다."],
      specs: [{ value: "누가·언제", label: "끼니마다" }, { value: "한 번 더 묻기", label: "이미 줬으면" }],
      a11y: ["끼니는 제목이 있는 목록이다.", "물음이 나오면 안 줄래요로 초점을 옮긴다.", "버튼 이름에 끼니를 넣는다."],
      prompt: "밥 준 기록(Feeding log): 오늘 남은 밥, 끼니와 줄 때와 양, 준 사람과 때, 줬어요, 한 번 더 확인, 되돌리기, 끊긴 때 안내. 상태는 due, given, confirming-again, undone, waiting-to-send, loading, offline, error. 누가 언제 줬는지 먼저 보인다.",
      source: 'mobile/FeedingLog.tsx',
      Demo: FeedingLogDemo,
    },
    {
      id: "portion-guide",
      name: "사료 양 어림하기",
      english: "Portion guide",
      description: "몸무게와 사료의 열량으로 한 번에 줄 양을 어림한다.",
      behavior: ["답은 숫자 하나가 아니라 범위로 쓴다.", "한 살이 안 됐거나 새끼를 가졌거나 아프면 셈하지 않고 병원에 묻게 한다.", "간식만큼 빼라고 쓴다.", "몸무게를 다시 재고 고치라고 쓴다.", "열량이 어디 적혀 있는지 알려 준다."],
      specs: [{ value: "범위", label: "답" }, { value: "셈하지 않음", label: "자라거나 아프면" }],
      a11y: ["숫자 칸마다 이름과 단위가 있다.", "결과가 바뀌면 조용히 알린다."],
      prompt: "사료 양 어림하기(Portion guide): 개와 고양이, 몸무게, 사료 100g의 열량, 하루에 주는 번, 어떤 아이인지, 셈하지 않는 때, 한 번에 줄 양의 범위. 상태는 default, range, growing-or-sick, loading, error. 범위로 쓰고 어림이라고 밝힌다.",
      source: 'mobile/PortionGuide.tsx',
      Demo: PortionGuideDemo,
    },
    {
      id: "walk-tracker",
      name: "산책하기",
      english: "Walk tracker",
      description: "걷는 동안 시간과 거리, 있었던 일을 한 손으로 적는다.",
      behavior: ["있었던 일은 크게 눌러 바로 적고 하나씩 지운다.", "있는 곳은 산책하는 동안에만 본다고 시작하기 전에 쓴다.", "있는 곳을 모르면 거리를 0으로 쓰지 않고 모른다고 쓴다.", "끝낸 뒤에도 이어서 걷거나 고칠 수 있다."],
      specs: [{ value: "한 번 누르기", label: "적는 법" }, { value: "산책하는 동안만", label: "위치" }],
      a11y: ["단계가 바뀌면 제목으로 초점을 옮긴다.", "시간은 저절로 읽지 않는다.", "버튼 이름에 지금 몇 번인지 넣는다."],
      prompt: "산책하기(Walk tracker): 시작, 시간과 거리, 오줌·똥·물 마심, 쉬기, 끝내기, 마지막 것 지우기, 저장, 위치를 모를 때. 상태는 before, walking, resting, done, no-location, offline. 있었던 일을 한 번에 적게 한다.",
      source: 'mobile/WalkTracker.tsx',
      Demo: WalkTrackerDemo,
    },
    {
      id: "food-safety",
      name: "먹어도 되는지 보기",
      english: "Food safety check",
      description: "동물에게 주면 안 되는 것을 찾고, 이미 먹었으면 할 일을 안다.",
      behavior: ["위험한 것만 싣고 먹어도 된다고 하지 않는다.", "목록에 없으면 안전하다는 뜻이 아니라고 쓴다.", "이미 먹었으면 병원에 전화하는 일을 가장 크게 쓰고 무엇을 말할지 알려 준다.", "병원이 말하기 전에 억지로 토하게 하지 말라고 쓴다.", "목록은 인터넷이 끊겨도 보인다."],
      specs: [{ value: "주지 않을 것만", label: "싣는 것" }, { value: "전화가 먼저", label: "이미 먹었으면" }],
      a11y: ["찾은 수를 알린다.", "위험은 색과 그림, 글로 함께 구분한다.", "할 일이 열리면 제목으로 초점을 옮긴다."],
      prompt: "먹어도 되는지 보기(Food safety check): 먹이 찾기, 이름과 까닭, 주지 마세요와 조심하세요, 목록에 없을 때, 이미 먹었어요, 할 일과 전화. 상태는 default, searching, not-listed, ate-it, loading, offline, error. 모르면 모른다고 쓴다.",
      source: 'mobile/FoodSafety.tsx',
      Demo: FoodSafetyDemo,
    },
    {
      id: "sitter-note",
      name: "맡길 때 남기는 글",
      english: "Sitter note",
      description: "동물을 맡길 때 밥, 산책, 약, 연락할 곳을 빠뜨리지 않게 쓴다.",
      behavior: ["꼭 있어야 할 것이 비면 보내기 전에 그 칸으로 옮긴다.", "약이 없어도 없다고 쓰게 한다.", "문 비밀번호가 보이면 다른 길로 알리라고 말한다.", "맡기는 때가 지나면 글을 볼 수 없게 한다.", "못 보내도 쓴 글은 남는다."],
      specs: [{ value: "연락할 곳", label: "꼭 쓸 것" }, { value: "맡기는 동안만", label: "볼 수 있는 때" }],
      a11y: ["칸마다 이름과 도움말이 있다.", "빈 칸은 색과 글로 함께 알린다.", "보내면 제목으로 초점을 옮긴다."],
      prompt: "맡길 때 남기는 글(Sitter note): 맡기는 때, 밥, 산책, 약, 급할 때 연락할 곳, 꼭 쓸 것, 문 비밀번호 알림, 보내기, 고치기. 상태는 default, missing, secret-found, sent, offline, failed. 급할 때 연락할 곳을 꼭 쓰게 한다.",
      source: 'mobile/SitterNote.tsx',
      Demo: SitterNoteDemo,
    },
    {
      id: "lost-pet",
      name: "잃어버렸을 때",
      english: "Lost pet",
      description: "동물을 잃어버렸을 때 할 일을 차례로 하고 이웃에게 알린다.",
      behavior: ["할 일을 먼저 보이고 글은 그 아래에서 만든다.", "주인만 아는 특징 하나는 글에서 빼고, 연락한 사람에게 물어보라고 쓴다.", "전화번호를 보일지 고르게 한다.", "먼저 돈을 보내라고 하면 보내지 말라고 쓴다.", "찾으면 글을 내리고 알린 곳에도 말하게 한다."],
      specs: [{ value: "할 일", label: "먼저" }, { value: "특징 하나", label: "글에서 빼 둠" }],
      a11y: ["할 일은 체크박스다.", "어디인지 비면 그 칸으로 초점을 옮긴다.", "단계가 바뀌면 제목으로 옮긴다."],
      prompt: "잃어버렸을 때(Lost pet): 할 일 목록, 마지막으로 본 곳과 때, 전화번호 보이기, 알리는 글 미리 보기, 빼 둔 특징, 알리기, 찾았어요 확인, 되돌리기. 상태는 writing, missing-place, posted, confirming-found, found, offline, failed. 지금 할 일부터 보인다.",
      source: 'mobile/LostPet.tsx',
      Demo: LostPetDemo,
    },
    {
      id: "adoption-card",
      name: "입양 공고",
      english: "Adoption card",
      description: "입양할 수 있는지와 성격을 보고 만나 보자고 한다.",
      behavior: ["주인을 찾는 동안에는 입양을 받지 않고 언제까지인지 쓴다.", "성격을 모르면 모른다고 쓴다.", "먼저 신청한 차례가 아니라고 처음에 쓴다.", "만나기 전에 집에서 확인할 것을 묻는다.", "만나자고 한 것은 거둘 수 있다."],
      specs: [{ value: "모른다고 쓰기", label: "모르는 성격" }, { value: "만나기", label: "먼저 하는 일" }],
      a11y: ["동물마다 제목이 있다.", "버튼 이름에 동물 이름을 넣는다.", "잘함과 힘듦은 그림과 글로 함께 쓴다."],
      prompt: "입양 공고(Adoption card): 이름과 종류, 어떤 아이인지, 입양할 수 있는지, 아는 것과 모르는 것, 만나기 전 확인, 만나자고 하기, 거두기, 알림. 상태는 available, finding-owner, checking-home, requested, loading, empty, offline, error. 모르는 성격은 모른다고 쓴다.",
      source: 'mobile/AdoptionCard.tsx',
      Demo: AdoptionCardDemo,
    },
  ],
} satisfies KitGroup;
