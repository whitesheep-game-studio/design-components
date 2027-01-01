import type { KitGroup } from '../types';
import { Demo as CrateBottomDemo } from './CrateBottom';
import { Demo as GasApartDemo } from './GasApart';
import { Demo as ColdOrNotDemo } from './ColdOrNot';
import { Demo as PotatoGreenDemo } from './PotatoGreen';
import { Demo as WildFindDemo } from './WildFind';
import { Demo as BoilNoteDemo } from './BoilNote';
import { Demo as MelonCutDemo } from './MelonCut';
import { Demo as MoldPullDemo } from './MoldPull';

// 과일·채소 가게: WSDS 1.84.0 명세 예제.
export default {
  platform: 'mobile',
  group: '과일·채소 가게',
  order: 158,
  items: [
    {
      id: "crate-bottom",
      name: "상자 밑까지 보기",
      english: "Crate bottom",
      description: "위에만 좋은 것이 있는 상자를 그대로 파는 일을 막는다.",
      behavior: ["상자의 위와 가운데, 밑을 하나씩 들어 보고 무른 것을 센다.", "안 본 칸은 0이 아니라 안 봄으로 보이고, 세 칸을 모두 볼 때까지 진열하기를 열지 않는다.", "무른 것이 정한 수를 넘으면 남은 칸을 다 안 봤어도 진열하는 길을 숨기고 사진을 찍어 돌려보내게 한다.", "정한 수 안이면 골라낸 다음에 진열한다.", "골라낸 것을 밑에 다시 넣는 길은 두지 않는다.", "정한 수는 앱이 넘긴다."],
      specs: [{ value: "안 본 칸이 있으면", label: "진열하지 않음" }, { value: "정한 수를 넘으면", label: "사진을 찍어 돌려보냄" }],
      a11y: ["칸마다 무른 것의 수와 안 본 칸을 이어 읽는다."],
      prompt: "상자 밑까지 보기(Crate bottom): 상자, 위 칸, 가운데 칸, 밑 칸, 무른 것의 수, 골라낼 수 있는 수, 돌려보낸 상자. 상태는 default, unseen, looking, picking, too-many, returned, on-shelf, offline. 밑 칸까지 들어 본다.",
      source: 'mobile/CrateBottom.tsx',
      Demo: CrateBottomDemo,
    },
    {
      id: "gas-apart",
      name: "따로 둘 과일",
      english: "Gas apart",
      description: "사과 옆에 둔 상추가 금방 누레지는 일을 막는다.",
      behavior: ["들어온 것을 하나씩 보이고 어느 칸에 둘지 말해 준다.", "가스를 내는 과일은 왼쪽, 가스에 상하는 채소는 오른쪽이다.", "자리가 없다고 하면 섞어 두지 않고 봉지에 담아 떨어뜨리게 한다.", "다 놓은 다음에는 누레진 것이 있다는 단추를 둔다.", "누르면 누레진 것을 빼고 칸 사이를 벌리게 한다.", "왜 그런지는 한 줄로만 적는다.", "무엇이 가스를 내는지는 앱이 넘긴다."],
      specs: [{ value: "가스를 내는 과일이면", label: "왼쪽 칸" }, { value: "자리가 없으면", label: "봉지에 담아 떨어뜨림" }],
      a11y: ["놓은 것의 수와 지금 놓을 것, 놓을 칸을 이어 읽는다."],
      prompt: "따로 둘 과일(Gas apart): 가스를 내는 과일, 상하기 쉬운 채소, 왼쪽 칸, 오른쪽 칸, 봉지, 누레진 채소. 상태는 default, placing, no-room, wrapped, all-apart, turned-yellow, moved, offline. 사과와 상추를 다른 칸에 둔다.",
      source: 'mobile/GasApart.tsx',
      Demo: GasApartDemo,
    },
    {
      id: "cold-or-not",
      name: "냉장고에 넣을지 보기",
      english: "Cold or not",
      description: "바나나와 고구마가 찬 데서 까맣게 상하는 일을 막는다.",
      behavior: ["무엇을 둘지 고르면 맞는 온도를 띠로 보인다.", "둘 자리의 온도는 재기 전에 비워 두고, 안 쟀으면 두었다는 단추를 잠근다.", "너무 차면 냉장고에 넣지 말라고, 너무 따뜻하면 더 찬 데를 찾으라고 한다.", "다른 것을 고르면 잰 온도를 비운다.", "둔 다음에는 까맣게 변했다는 단추를 둔다.", "누르면 찬 데서 꺼내고 팔지 않게 한다.", "맞는 온도는 앱이 넘긴다."],
      specs: [{ value: "맞는 온도보다 차면", label: "냉장고에 넣지 않음" }, { value: "안 쟀으면", label: "두었다는 단추를 잠금" }],
      a11y: ["고른 것과 맞는 온도, 잰 온도를 이어 읽는다."],
      prompt: "냉장고에 넣을지 보기(Cold or not): 과일과 채소, 맞는 온도, 둘 자리의 온도, 냉장고, 가게 안, 까맣게 변한 것. 상태는 default, unmeasured, too-cold, too-warm, fits, kept, turned-black, offline. 둘 자리의 온도를 먼저 잰다.",
      source: 'mobile/ColdOrNot.tsx',
      Demo: ColdOrNotDemo,
    },
    {
      id: "potato-green",
      name: "싹 난 감자 골라내기",
      english: "Potato green",
      description: "싹 난 감자를 먹고 배탈이 나는 일을 막는다.",
      behavior: ["감자를 하나씩 보고 깨끗한지, 싹이 났는지, 초록색인지 고른다.", "안 본 감자는 깨끗하다고 하지 않는다.", "싹이 났거나 초록색이면 빼 두고 팔거나 덤으로 주지 않는다.", "다 보면 빼 둔 것을 버리고 남은 감자는 빛을 가려 덮게 한다.", "손님이 먹고 아프다고 한다는 단추를 늘 두고, 누르면 병원에 가시게 하고 남은 감자를 들고 가라고 말하게 하며 같은 상자를 팔지 않게 한다.", "도려내고 파는 길은 두지 않는다."],
      specs: [{ value: "싹이 났거나 초록색이면", label: "팔지도 주지도 않음" }, { value: "손님이 아프다고 하면", label: "병원과 남은 감자" }],
      a11y: ["깨끗한 것과 빼 둔 것, 안 본 것의 수를 이어 읽는다."],
      prompt: "싹 난 감자 골라내기(Potato green): 감자, 싹, 초록색 껍질, 빼 둔 감자, 덮은 상자, 아픈 손님. 상태는 default, looking, sprouted, green, set-aside, covered, customer-ill, offline. 초록색이면 작아도 뺀다.",
      source: 'mobile/PotatoGreen.tsx',
      Demo: PotatoGreenDemo,
    },
    {
      id: "wild-find",
      name: "산에서 딴 것 받지 않기",
      english: "Wild find",
      description: "독버섯이나 독풀을 파는 일을 막는다.",
      behavior: ["어디에서 왔는지부터 묻는다.", "산에서 땄으면 생김새를 보지 않고 받지 않는다.", "색이나 벌레 먹은 자국으로 가르는 길은 두지 않는다.", "기른 것이면 기른 곳과 딴 날이 적힌 종이를 모두 본 다음에 받는다.", "이미 진열대에 섞었다는 단추를 두고, 누르면 같은 칸을 모두 치우고 사 간 분께 알리게 한다.", "벌써 먹었다는 단추를 늘 두고, 누르면 아프지 않아도 바로 병원에 가고 남은 것을 들고 가게 한다."],
      specs: [{ value: "산에서 땄으면", label: "받지 않음" }, { value: "벌써 먹었으면", label: "아프지 않아도 병원" }],
      a11y: ["온 곳과 본 종이, 받았는지를 이어 읽는다."],
      prompt: "산에서 딴 것 받지 않기(Wild find): 가져온 사람, 산에서 딴 버섯과 나물, 기른 곳이 적힌 종이, 이미 섞인 진열대, 먹은 사람. 상태는 default, wild, papers, no-papers, received, mixed-in, eaten, hospital, offline. 기른 곳이 적힌 것만 받는다.",
      source: 'mobile/WildFind.tsx',
      Demo: WildFindDemo,
    },
    {
      id: "boil-note",
      name: "데쳐 먹는 나물 알려 드리기",
      english: "Boil note",
      description: "원추리나 고사리를 생으로 먹고 아픈 일을 막는다.",
      behavior: ["어떤 나물인지 고르면 데쳐야 하는지 생으로 먹어도 되는지 보인다.", "데쳐야 하는 나물은 쪽지를 붙이고 말로도 알려 드린 다음에 건넨다.", "어린 순만 먹는 나물은 자란 것인지 먼저 묻고, 자랐으면 팔지 않는다.", "드시고 아프다는 단추를 늘 두고, 누르면 병원에 가시게 하고 같은 나물을 팔지 않게 한다.", "나물 이름을 모르면 팔지 않는다.", "담글 시간과 나물마다의 법은 앱이 넘긴다."],
      specs: [{ value: "데쳐야 하는 나물이면", label: "쪽지를 붙이고 건넴" }, { value: "너무 자란 순이면", label: "팔지 않음" }],
      a11y: ["고른 나물과 데쳐야 하는지, 쪽지를 붙였는지를 이어 읽는다."],
      prompt: "데쳐 먹는 나물 알려 드리기(Boil note): 나물, 데치는 냄비, 찬물, 담글 시간, 적은 쪽지, 너무 자란 순, 아픈 손님. 상태는 default, boil-first, young-check, overgrown, note-left, handed-over, raw-ok, customer-ill, offline. 쪽지와 말로 두 번 알린다.",
      source: 'mobile/BoilNote.tsx',
      Demo: BoilNoteDemo,
    },
    {
      id: "melon-cut",
      name: "수박 잘라 팔기",
      english: "Melon cut",
      description: "자른 수박을 밖에 오래 두었다가 파는 일을 막는다.",
      behavior: ["껍질과 칼, 손을 모두 씻은 다음에 자르기를 연다.", "금이 간 수박은 자르지 않고 버린다.", "자른 때부터 밖에 둔 시간을 센다.", "냉장고에 넣으면 시간을 멈추지만 지우지 않고, 다시 꺼내면 이어서 센다.", "정한 시간이나 정한 날이 지나면 파는 단추를 숨기고 버리게 한다.", "지난 시간은 앱이 시계로 세어 넘기고, 더하고 빼는 단추는 고칠 때만 쓴다.", "정한 시간과 날은 앱이 넘긴다."],
      specs: [{ value: "정한 시간이 지나면", label: "팔지 않고 버림" }, { value: "냉장고에 넣었다 꺼내면", label: "시간을 이어 셈" }],
      a11y: ["씻은 것과 밖에 둔 시간, 정한 시간을 이어 읽는다."],
      prompt: "수박 잘라 팔기(Melon cut): 수박, 껍질, 칼과 도마, 자른 조각, 밖에 둔 시간, 정한 시간, 냉장고, 자른 날. 상태는 default, washing, cracked, cut-out, chilled, out-again, too-long, too-old, thrown-away, offline. 꺼낼 때마다 시간을 이어 센다.",
      source: 'mobile/MelonCut.tsx',
      Demo: MelonCutDemo,
    },
    {
      id: "mold-pull",
      name: "곰팡이 핀 과일 치우기",
      english: "Mold pull",
      description: "한 알의 곰팡이가 상자 모두로 번지는 일을 막는다.",
      behavior: ["곰팡이 핀 과일을 고르면 냄새를 맡지 말고 봉지에 담게 한다.", "그다음 그 옆에 닿은 것을 하나씩 본다.", "안 본 것은 깨끗하다고 하지 않는다.", "닿은 것에도 곰팡이가 있으면 담고, 그 옆까지 이어서 본다.", "모두 본 다음에 자리를 닦게 한다.", "무른 과일은 도려내지 않고 통째로 버린다.", "곰팡이 핀 쪽을 밑으로 돌려놓는 길은 두지 않는다."],
      specs: [{ value: "닿은 과일이면", label: "하나씩 들어 봄" }, { value: "닿은 것에도 피었으면", label: "그 옆까지 봄" }],
      a11y: ["담은 수와 볼 것의 수, 지금 볼 과일의 번호를 이어 읽는다."],
      prompt: "곰팡이 핀 과일 치우기(Mold pull): 과일 여섯 알, 곰팡이, 봉지, 닿은 과일, 닦은 자리. 상태는 default, bagging, checking-near, spread, wiping, clean, offline. 옆에 닿은 것도 들어 본다.",
      source: 'mobile/MoldPull.tsx',
      Demo: MoldPullDemo,
    },
  ],
} satisfies KitGroup;
