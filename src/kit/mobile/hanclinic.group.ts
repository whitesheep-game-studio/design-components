import type { KitGroup } from '../types';
import { Demo as NeedleCountDemo } from './NeedleCount';
import { Demo as MoxaWatchDemo } from './MoxaWatch';
import { Demo as CupTimeDemo } from './CupTime';
import { Demo as NeedleFaintDemo } from './NeedleFaint';
import { Demo as HerbAskDemo } from './HerbAsk';
import { Demo as HerbWeighDemo } from './HerbWeigh';
import { Demo as HerbBoilDemo } from './HerbBoil';
import { Demo as HerbDrawerDemo } from './HerbDrawer';

// 한의원: WSDS 1.60.0 명세 예제.
export default {
  platform: 'mobile',
  group: '한의원',
  order: 134,
  items: [
    {
      id: "needle-count",
      name: "침 세기",
      english: "Needle count",
      description: "몸에 침을 남긴 채 보내지 않는다.",
      behavior: ["자리마다 놓은 수와 뺀 수를 나란히 쓴다.", "놓은 수, 뺀 수, 뜯은 봉투 수가 모두 같을 때만 다 뺐다고 쓴다.", "하나라도 다르면 옷을 입거나 일어나게 하지 않고 모자란 수와 자리를 가장 위에 쓴다.", "찾을 곳은 머리카락 속, 옷과 수건 밑, 침대 틈, 바닥 차례로 하나씩 보인다.", "손으로 쓸어 찾지 않고 눈으로 먼저 보게 한다.", "빈 봉투는 끝날 때까지 버리지 않게 한다.", "봉투가 더 많으면 떨어뜨리거나 쓰지 않은 침인지 묻는다.", "찾지 못하면 수를 고쳐 맞추게 하지 않고 의사를 부른다.", "누가 셌는지는 남기되 잘못한 사람으로 쓰지 않는다.", "놓은 수는 놓은 사람이 적은 것을 앱이 넘긴다."],
      specs: [{ value: "수가 하나라도 다르면", label: "다 뺐다고 쓰지 않음" }, { value: "찾지 못하면", label: "수를 고치지 않고 의사를 부름" }],
      a11y: ["자리마다 놓은 수와 뺀 수, 모자란 수와 자리를 이어 읽는다.", "모자라면 바로 읽는다."],
      prompt: "침 세기(Needle count): 몸 그림, 자리마다 놓은 수, 뺀 수, 뜯은 봉투 수, 버린 수, 모자란 수, 모자란 자리, 찾을 곳, 다시 세기, 다 뺌, 의사 부르기. 상태는 default, placing, waiting, taking-out, short, over, looking, found, not-found, doctor-called, matched, failed, offline. 수가 다르면 일어나기 전에 찾는다.",
      source: 'mobile/NeedleCount.tsx',
      Demo: NeedleCountDemo,
    },
    {
      id: "moxa-watch",
      name: "뜸 지켜보기",
      english: "Moxa watch",
      description: "데는 것을 참게 하지 않는다.",
      behavior: ["뜨거워요를 누르면 까닭을 묻지 않고 떼기를 가장 먼저 보인다.", "참으면 더 좋다고 쓰지 않는다.", "답이 없으면 괜찮다는 뜻으로 여기지 않고 떼고 피부를 보게 한다.", "느낌이 둔하다고 한 자리는 말로만 묻지 않고 눈으로 더 자주 보게 하며 의사에게 올려도 되는지 먼저 묻는다.", "시간이 남아도 피부가 붉게 부으면 떼게 한다.", "데었으면 흐르는 찬물로 20분 넘게 식히고 물집을 터뜨리지 않으며 의사를 부르게 한다.", "물집을 원래 생기는 것이라고 쓰지 않는다.", "뗀 뜸은 불이 꺼진 것을 본 뒤에만 치웠다고 쓴다.", "불이 있는 동안 방을 비우는 단추를 두지 않는다.", "시간과 묻는 사이는 앱이 넘긴다."],
      specs: [{ value: "뜨겁다고 하면", label: "묻지 않고 떼기부터" }, { value: "느낌이 둔한 자리면", label: "말로만 묻지 않고 눈으로 봄" }],
      a11y: ["자리와 지난 시간, 마지막 답, 지금 할 일을 이어 읽는다.", "뜨거우면 바로 읽는다."],
      prompt: "뜸 지켜보기(Moxa watch): 올린 자리, 뜸 종류, 지난 시간, 남은 시간, 느낌이 둔한 자리, 뜨거운지 묻기, 괜찮아요, 뜨거워요, 답 없음, 떼기, 피부 보기, 덴 자리 식히기, 불 끄기, 바람. 상태는 default, asked-before, on, warm, hot, no-answer, numb-skin, taken-off, burned, cooling, ash-out, smoky, failed, offline. 뜨겁다고 하면 바로 뗀다.",
      source: 'mobile/MoxaWatch.tsx',
      Demo: MoxaWatchDemo,
    },
    {
      id: "cup-time",
      name: "부항 떼는 때",
      english: "Cupping time",
      description: "오래 붙여 물집이 생기게 하지 않는다.",
      behavior: ["붙이기 전에 피를 묽게 하는 약, 얇거나 다친 피부, 임신, 느낌이 둔한 자리를 묻고 하나라도 있으면 의사가 보기 전에는 시작하지 않는다.", "컵마다 지난 시간을 숫자로 쓰고 가장 오래된 컵을 먼저 떼게 한다.", "정한 시간이 지나면 더 붙이기를 보이지 않는다.", "붉거나 보라색 자국은 며칠 간다고 쓰고 자국이 짙을수록 몸이 나쁘다고 쓰지 않는다.", "물집이 보이면 터뜨리지 않고 떼고 의사를 부르게 한다.", "피가 난 컵은 다시 쓰는 줄에 넣지 못하고 한 번 쓰고 버리는 통으로만 보낸다.", "장갑을 끼라고 떼기 전에 쓴다.", "모두 떼기 전에는 끝났다고 쓰지 않는다.", "시간은 앱이 넘긴다."],
      specs: [{ value: "정한 시간이 지났으면", label: "더 붙이기를 감춤" }, { value: "피가 난 컵이면", label: "버리는 통으로만 보냄" }],
      a11y: ["컵 자리와 지난 시간, 먼저 뗄 컵과 남은 수를 이어 읽는다."],
      prompt: "부항 떼는 때(Cupping time): 등 그림, 컵 자리, 붙인 때, 지난 시간, 뗄 때, 먼저 뗄 컵, 붙이지 않는 자리, 물어볼 것, 물집, 피가 난 컵, 버리는 곳, 다 뗌. 상태는 default, asking, held, on, due, over, blister, wet-cup, thrown, all-off, failed, offline. 가장 오래 붙인 컵부터 뗀다.",
      source: 'mobile/CupTime.tsx',
      Demo: CupTimeDemo,
    },
    {
      id: "needle-faint",
      name: "침 맞다 어지러울 때",
      english: "Needle faint",
      description: "쓰러져 다치지 않게 한다.",
      behavior: ["대답이 없는지부터 묻고 없으면 다른 차례를 건너뛰어 119와 가슴 누르기를 보인다.", "대답하면 새로 놓기를 멈추고 놓은 침을 모두 빼고 눕히기를 하나씩만 보인다.", "앉은 채로 두거나 혼자 화장실에 가게 하지 않는다.", "뺀 침 수가 놓은 수와 다르면 그 수를 계속 보인다.", "곁을 비우지 않고 의사는 불러서 오게 한다.", "나아졌다고 해도 바로 서지 않고 앉았다가 서게 한다.", "정한 시간이 지나도 낫지 않으면 의사가 119를 부를지 정하게 올린다.", "침이 몸에 맞아서 그렇다고 쓰지 않는다.", "다음에 누워서 맞도록 적되 겁이 많다고 적지 않는다.", "화면은 119에 저절로 전화하지 않는다.", "시간은 앱이 넘긴다."],
      specs: [{ value: "대답이 없으면", label: "119와 가슴 누르기부터" }, { value: "나아졌으면", label: "앉았다가 서게 함" }],
      a11y: ["지금 할 일 하나와 남은 침 수, 지난 시간을 이어 읽는다.", "대답이 없으면 바로 읽는다."],
      prompt: "침 맞다 어지러울 때(Needle faint): 어지러움 알림, 놓은 침 수, 멈추기, 모두 빼기, 눕히기, 곁에 있기, 숨과 대답 보기, 119, 가슴 누르기, 나아짐, 일어나 앉기, 의사 부르기, 적어 두기. 상태는 default, dizzy, stopped, needles-out, lying, watching, better, not-better, no-answer, called, sitting-up, noted, failed, offline. 침을 빼고 눕힌 뒤 곁에 있다.",
      source: 'mobile/NeedleFaint.tsx',
      Demo: NeedleFaintDemo,
    },
    {
      id: "herb-ask",
      name: "먹는 약 묻기",
      english: "Herb ask",
      description: "함께 먹으면 안 되는 약을 모르고 짓지 않는다.",
      behavior: ["먹는 약이 있는지 묻고 없어요와 몰라요를 나눈다.", "몰라요는 없는 것으로 넘기지 않고 약 봉투나 약국에 물어보게 한다.", "피를 묽게 하는 약, 당뇨약, 심장약, 정신과 약, 장기 이식 약은 이름을 몰라도 고를 수 있게 한다.", "하나라도 있으면 의사가 보기 전에는 짓기를 보이지 않는다.", "화면은 함께 먹어도 된다거나 안 된다고 스스로 정하지 않는다.", "먹던 약을 끊으라고 쓰지 않고 처방한 곳에 묻게 한다.", "임신과 수유는 다른 사람이 듣지 않게 화면에서 고르게 한다.", "건강식품과 차도 약처럼 묻는다.", "정신과 약처럼 말하기 어려운 것은 의사에게만 말하기를 고를 수 있다.", "접수하는 사람에게는 의사가 볼 것이 있다는 말만 보인다."],
      specs: [{ value: "먹는 약을 모르면", label: "없는 것으로 넘기지 않음" }, { value: "볼 것이 하나라도 있으면", label: "의사가 본 뒤에 지음" }],
      a11y: ["물음과 고른 답, 의사가 볼 것의 수, 지을 수 있는지를 이어 읽는다."],
      prompt: "먹는 약 묻기(Herb ask): 먹는 약, 약 봉투 보기, 건강식품, 임신·수유, 알레르기, 수술 날, 전에 먹은 한약, 모름, 물어볼 것, 의사에게 넘기기, 의사가 봄, 짓기. 상태는 default, asking, none, some, unknown, passed, doctor-looking, changed, cleared, stop-asked, failed, offline. 모르면 약 봉투를 보게 한다.",
      source: 'mobile/HerbAsk.tsx',
      Demo: HerbAskDemo,
    },
    {
      id: "herb-weigh",
      name: "약재 달기",
      english: "Herb weigh",
      description: "약재가 바뀌거나 무게가 틀리지 않는다.",
      behavior: ["한 첩 무게에 첩 수를 곱한 모두 달 무게를 크게 쓰고 어떻게 나왔는지 곁에 쓴다.", "저울이 맞는 무게 안에 들어야 담기를 보인다.", "넘치면 덜어내게 하고 이미 섞인 데서 골라내지 않게 한다.", "이름이 비슷한 약재는 두 이름을 나란히 쓰고 서랍의 이름표를 다시 읽게 한다.", "독이 있는 약재는 다른 사람이 함께 본 뒤에만 담는다.", "같은 사람이 두 번 누르지 못한다.", "없는 약재를 비슷한 것으로 바꾸지 않고 의사에게 묻게 한다.", "담은 약재는 지우지 않고 무게와 함께 남긴다.", "다 담았다고는 처방의 약재 수와 담은 수가 같을 때만 쓴다.", "그만두면 어디까지 담았는지 봉투에 쓰게 한다.", "무게와 맞는 폭은 앱이 넘긴다."],
      specs: [{ value: "독이 있는 약재면", label: "다른 사람이 함께 봄" }, { value: "약재가 없으면", label: "바꾸지 않고 의사에게 물음" }],
      a11y: ["약재 이름과 달 무게, 지금 무게와 모자라거나 넘치는 양을 이어 읽는다."],
      prompt: "약재 달기(Herb weigh): 처방, 첩 수, 약재 이름과 자리, 한 첩 무게, 모두 달 무게, 저울 바늘, 모자람, 맞음, 넘침, 둘이 볼 약재, 봉투 바코드, 빠진 약재, 다 담음. 상태는 default, picking, wrong-herb, under, right, over, second-person, missing-herb, all-in, stopped, failed, offline. 모두 달 무게를 먼저 쓴다.",
      source: 'mobile/HerbWeigh.tsx',
      Demo: HerbWeighDemo,
    },
    {
      id: "herb-boil",
      name: "약 달이기",
      english: "Herb boil",
      description: "다른 사람의 약과 섞이거나 태우지 않는다.",
      behavior: ["솥마다 약의 번호와 지금 하는 일, 남은 시간을 함께 쓴다.", "솥 앞의 이름표를 읽어 맞을 때만 다음으로 넘긴다.", "먼저 넣을 약재와 나중에 넣을 약재가 있으면 넣을 때 바로 알리고 넣은 때를 남긴다.", "독이 있어 오래 달여야 하는 약재는 정한 시간이 차기 전에 다음으로 넘기지 못하고 줄이는 단추를 두지 않는다.", "몇 분이면 독이 없어진다고 쓰지 않는다.", "탄 약은 물을 더 부어 살리지 않고 버리고 처음부터 다시 달이게 한다.", "봉지 수가 모자라면 물을 타서 맞추지 않는다.", "솥을 씻었다고 누르기 전에는 다음 약을 넣지 못한다.", "환자 이름은 가운데를 가리고 병 이름은 솥에 쓰지 않는다.", "시간과 물은 앱이 넘긴다."],
      specs: [{ value: "탔으면", label: "버리고 처음부터 다시" }, { value: "봉지 수가 모자라면", label: "물을 타지 않고 까닭을 봄" }],
      a11y: ["솥 번호와 지금 하는 일, 남은 시간, 다음에 넣을 약재를 이어 읽는다."],
      prompt: "약 달이기(Herb boil): 솥, 이름표 번호, 물 높이, 담그기, 먼저 넣을 약재, 끓이기, 나중에 넣을 약재, 거르기, 봉지에 담기, 봉지 수, 탐, 솥 씻기, 때. 상태는 default, soaking, first-herb, boiling, late-herb, straining, packing, count-short, burnt, washed, done, failed, offline. 탄 약은 버리고 다시 달인다.",
      source: 'mobile/HerbBoil.tsx',
      Demo: HerbBoilDemo,
    },
    {
      id: "herb-drawer",
      name: "약장 살피기",
      english: "Herb drawer",
      description: "엉뚱한 약재나 상한 약재를 꺼내지 않는다.",
      behavior: ["서랍마다 이름과 남은 양, 쓸 수 있는 날을 쓴다.", "이름이나 생김새가 비슷한 약재가 붙어 있으면 둘을 잇는 선과 글로 알리고 떨어뜨려 놓게 한다.", "말린 것은 눈으로 가리기 어렵다고 쓰고 사진만 보고 맞다고 하지 않는다.", "봉투의 이름표와 서랍 이름이 같을 때만 채우기를 보인다.", "새것을 옛것 위에 붓지 않고 옛것을 먼저 쓰게 한다.", "곰팡이나 벌레가 보이면 그 부분만 떼어 쓰지 않고 서랍을 모두 비우게 한다.", "쓸 수 있는 날이 지난 것은 꺼내기를 감춘다.", "독이 있는 약재는 잠근 곳에 따로 두고 다른 서랍과 같은 줄에 그리지 않는다.", "버린 양과 까닭을 남긴다.", "약재와 날짜는 앱이 넘긴다."],
      specs: [{ value: "비슷한 약재가 붙어 있으면", label: "떨어뜨려 놓게 함" }, { value: "곰팡이가 보이면", label: "서랍을 모두 비움" }],
      a11y: ["서랍 이름과 남은 양, 날짜, 살필 까닭을 이어 읽는다."],
      prompt: "약장 살피기(Herb drawer): 약장 그림, 서랍 이름, 남은 양, 쓸 수 있는 날, 비슷한 약재, 독이 있는 약재, 잠금, 곰팡이·벌레, 채우기, 옛것 먼저, 버림, 봉투 이름표. 상태는 default, picked, look-alike, near-date, past-date, moldy, locked, low, refilled, moved, thrown, failed, offline. 봉투 이름표를 읽고 채운다.",
      source: 'mobile/HerbDrawer.tsx',
      Demo: HerbDrawerDemo,
    },
  ],
} satisfies KitGroup;
