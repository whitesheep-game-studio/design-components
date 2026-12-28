import type { KitGroup } from '../types';
import { Demo as BakeTimesDemo } from './BakeTimes';
import { Demo as CakeOrderDemo } from './CakeOrder';
import { Demo as BreadSliceDemo } from './BreadSlice';
import { Demo as BreadKeepDemo } from './BreadKeep';
import { Demo as DoughWatchDemo } from './DoughWatch';
import { Demo as OvenDeckDemo } from './OvenDeck';
import { Demo as BakeCountDemo } from './BakeCount';
import { Demo as BreadLeftDemo } from './BreadLeft';

// 빵집: WSDS 1.43.0 명세 예제.
export default {
  platform: 'mobile',
  group: '빵집',
  order: 117,
  items: [
    {
      id: "bake-times",
      name: "빵 나오는 때",
      english: "Bake times",
      description: "갓 나온 빵을 먹으려고 여러 번 묻거나 헛걸음하지 않는다.",
      behavior: ["지금 있는 빵과 나올 빵을 나누고 때가 이른 것부터 세운다.", "때는 \"3시쯤\"처럼 쓰고 분까지 약속하지 않는다.", "늦어지면 처음 때와 새 때를 함께 쓴다.", "다 팔린 빵은 지우지 않고 다음에 나올 때를 쓴다.", "알림은 고른 빵만 한 번 보내고 광고를 섞지 않는다.", "알림을 받아도 맡아 둔 것은 아니라고 쓴다.", "남은 수로 재촉하지 않는다.", "때와 있는지는 가게가 넘긴다."],
      specs: [{ value: "나올 때", label: "몇 시쯤으로" }, { value: "알림", label: "고른 빵만 한 번" }],
      a11y: ["빵 이름, 지금 있는지, 나올 때를 이어 읽는다.", "알림 단추는 켜졌는지와 빵 이름을 함께 읽는다.", "때가 바뀌면 조용히 알린다."],
      prompt: "빵 나오는 때(Bake times): 지금 있는 빵, 나올 빵과 때, 늦어진 까닭, 다 팔린 빵과 다음 때, 나오면 알림, 오늘 끝. 상태는 default, out-now, notify-on, late, sold-out, day-over, updating, failed, offline. 늦어지면 처음 때도 남긴다.",
      source: 'mobile/BakeTimes.tsx',
      Demo: BakeTimesDemo,
    },
    {
      id: "cake-order",
      name: "케이크 맡기기",
      english: "Cake order",
      description: "받는 날에 글자나 크기가 달라 속상하지 않다.",
      behavior: ["크기는 먹을 사람 수로 고르고 지름을 함께 쓴다.", "쓴 글자는 띄어쓰기까지 그대로 미리 보이고 저절로 고치지 않는다.", "칸을 넘으면 자르지 않고 몇 자 넘었는지 쓴다.", "맞춤법이 이상해도 바꾸지 않고 그대로 쓸지만 묻는다.", "맡기기 전에 글자를 확인했다고 누르게 한다.", "언제까지 그만두면 돈을 모두 돌려받는지 값 옆에 쓴다.", "나이를 몰라도 초를 고를 수 있다.", "못 맡는 날은 까닭을 쓴다.", "글자 수와 그만둘 수 있는 날은 가게가 넘긴다."],
      specs: [{ value: "글자", label: "쓴 그대로" }, { value: "그만둘 수 있는 날", label: "값 옆에" }],
      a11y: ["미리 보기는 쓴 글자를 그대로 읽는다.", "넘은 글자 수는 칸에 이어 읽는다.", "못 고르는 날은 까닭을 읽는다."],
      prompt: "케이크 맡기기(Cake order): 먹을 사람 수와 크기, 케이크에 쓸 말과 미리 보기, 초, 찾는 날과 때, 값, 그만둘 수 있는 날, 글자 확인, 맡기기. 상태는 default, empty, too-long, preview, day-closed, checked, ordered, failed, offline. 쓴 글자를 그대로 보인다.",
      source: 'mobile/CakeOrder.tsx',
      Demo: CakeOrderDemo,
    },
    {
      id: "bread-slice",
      name: "빵 썰어 받기",
      english: "Bread slicer",
      description: "두께가 마음에 맞고 알레르기가 있는 사람이 모르고 먹지 않는다.",
      behavior: ["두께는 숫자와 그림을 함께 보이고 몇 장이 되는지 쓴다.", "안 썰고 받기를 같은 크기로 둔다.", "식지 않은 빵은 썰지 않는 까닭과 썰 수 있는 때를 쓴다.", "같은 기계로 써는 견과나 참깨 빵이 있으면 썰기 전에 알리고 알레르기가 있는지 묻는다.", "있거나 모르면 기계로 썰지 않고 직원에게 묻게 한다.", "기계를 닦았으니 괜찮다고 약속하지 않는다.", "답한 것은 저장하지 않는다.", "같은 기계로 써는 것과 식는 때는 가게가 넘긴다."],
      specs: [{ value: "뜨거운 빵", label: "식은 뒤에" }, { value: "알레르기가 있으면", label: "기계로 안 썲" }],
      a11y: ["두께와 장 수를 이어 읽는다.", "알레르기가 있다고 하면 할 일을 바로 읽는다."],
      prompt: "빵 썰어 받기(Bread slicer): 빵과 두께 그림, 안 썰고 받기, 아직 뜨거울 때, 같은 기계로 써는 것, 알레르기 묻기, 부탁하기. 상태는 default, empty, too-hot, allergy, unsure, whole, asked, failed, offline. 같은 기계로 써는 것을 먼저 알린다.",
      source: 'mobile/BreadSlice.tsx',
      Demo: BreadSliceDemo,
    },
    {
      id: "bread-keep",
      name: "빵 두는 곳",
      english: "Bread storage",
      description: "맛있을 때 먹고 상한 것을 먹지 않는다.",
      behavior: ["빵 종류와 먹을 때를 고르면 둘 곳을 한 줄로 먼저 쓴다.", "크림이나 고기가 든 것은 바로 냉장하고 밖에 둔 때를 묻는다.", "식사빵은 이틀 안에 못 먹으면 썰어서 얼린다.", "곰팡이가 보이면 그 자리만 떼지 않고 봉지째 버리게 하고 냄새를 맡지 말라고 쓴다.", "며칠이라는 숫자보다 가게가 붙인 날을 먼저 따른다.", "못 먹고 버린 것을 탓하지 않는다.", "때와 온도는 가게가 넘긴다."],
      specs: [{ value: "곰팡이가 보이면", label: "봉지째 버림" }, { value: "크림이 든 것", label: "바로 냉장" }],
      a11y: ["둘 곳, 싸는 법, 때를 이어 읽는다.", "곰팡이가 보인다고 누르면 할 일을 바로 읽는다."],
      prompt: "빵 두는 곳(Bread storage): 무슨 빵인지, 언제 먹을지, 둘 곳과 싸는 법, 다시 데우기, 바로 냉장할 것, 곰팡이가 보일 때. 상태는 default, empty, today, freeze, fridge-now, too-long-out, mould, offline. 크림이 든 것은 먼저 가른다.",
      source: 'mobile/BreadKeep.tsx',
      Demo: BreadKeepDemo,
    },
    {
      id: "dough-watch",
      name: "반죽 부푼 것 보기",
      english: "Dough watch",
      description: "덜 부풀거나 지나친 반죽을 굽지 않는다.",
      behavior: ["둔 때는 알려 주되 때가 되었다고 다 되었다고 하지 않는다.", "손가락으로 누른 자국이 어떻게 되는지 사람이 고르고 그것으로 할 일을 쓴다.", "바로 올라오면 다시 볼 때를 정하고, 천천히 조금 올라오면 굽고, 그대로 꺼져 있으면 지나친 것이라고 쓴다.", "지나쳤으면 버리라고 하지 않고 다시 둥글리기와 납작하게 굽기를 함께 둔다.", "방이 차거나 더우면 다시 볼 때를 바꾼다.", "누가 늦게 봤는지 적지 않는다.", "다시 볼 때와 온도는 가게가 넘긴다."],
      specs: [{ value: "구울 때", label: "눌러 본 자국으로" }, { value: "지나쳤으면", label: "다시 둥글리기" }],
      a11y: ["눌러 본 자국과 할 일을 이어 읽는다.", "다시 볼 때가 되면 한 번만 알린다."],
      prompt: "반죽 부푼 것 보기(Dough watch): 반죽 이름과 둔 때, 방 온도, 부푼 만큼, 눌러 본 자국, 할 일, 다시 볼 때, 지나쳤을 때 할 일. 상태는 default, looking, not-yet, ready, over, cold-room, to-oven, failed, offline. 눌러 본 자국으로 정한다.",
      source: 'mobile/DoughWatch.tsx',
      Demo: DoughWatchDemo,
    },
    {
      id: "oven-deck",
      name: "오븐 단 보기",
      english: "Oven decks",
      description: "타거나 덜 익은 빵을 내지 않고 데지 않는다.",
      behavior: ["단은 오븐과 같은 차례로 세우고 급한 것도 자리를 옮기지 않는다.", "때가 되면 다 되었다고 하지 않고 색을 보라고 한다.", "사람이 \"꺼냈어요\"를 누른 뒤에만 단을 비운다.", "더 굽기는 2분씩 더한다.", "때가 지난 단은 색과 함께 지난 때를 글로 쓴다.", "정한 온도와 지금 온도가 다르면 숫자를 둘 다 쓴다.", "오븐을 앱이 끄거나 켜지 않는다.", "꺼내기 전에 장갑을 끼라고 쓴다.", "때와 온도는 가게가 넘긴다."],
      specs: [{ value: "때가 되면", label: "색을 보기" }, { value: "단을 비울 때", label: "꺼냈다고 누름" }],
      a11y: ["단 번호, 빵, 남은 때, 할 일을 이어 읽는다.", "볼 때가 되면 한 번만 알리고 1분마다 읽지 않는다."],
      prompt: "오븐 단 보기(Oven decks): 단마다 빵·온도·남은 때, 돌려 넣기, 색 보기, 더 굽기, 꺼냄, 때가 지남, 빈 단, 온도가 다를 때. 상태는 default, turn-soon, look-now, past-due, wrong-heat, more-time, all-empty, failed, offline. 단 자리를 그대로 둔다.",
      source: 'mobile/OvenDeck.tsx',
      Demo: OvenDeckDemo,
    },
    {
      id: "bake-count",
      name: "내일 구울 수",
      english: "Bake count",
      description: "너무 남기지도 일찍 떨어뜨리지도 않는다.",
      behavior: ["지난 같은 요일 네 번에 판 수와 남은 수를 함께 보인다.", "일찍 떨어진 날은 판 수만 보면 모자라 보이지 않으니 떨어진 때를 쓴다.", "어림한 만큼은 한 숫자가 아니라 사이로 쓰고 까닭을 붙인다.", "칸을 미리 채우지 않고 사람이 적는다.", "맡아 둔 수보다 적으면 정하기 전에 알린다.", "모아 둔 날이 적으면 어림하지 않는다.", "남긴 사람을 따지지 않는다.", "숫자는 가게가 넘긴다."],
      specs: [{ value: "어림한 만큼", label: "사이로" }, { value: "구울 수", label: "사람이 적음" }],
      a11y: ["빵마다 지난 요일의 수를 표로 읽는다.", "어림한 만큼은 까닭과 이어 읽는다."],
      prompt: "내일 구울 수(Bake count): 빵마다 지난 같은 요일에 판 수·남은 수·떨어진 때, 맡아 둔 수, 어림한 만큼과 까닭, 구울 수 칸, 정하기. 상태는 default, empty, sold-out-early, few-days, less-than-held, decided, changed, failed, offline. 떨어진 때를 함께 보인다.",
      source: 'mobile/BakeCount.tsx',
      Demo: BakeCountDemo,
    },
    {
      id: "bread-left",
      name: "남은 빵 나누기",
      english: "Leftover bread",
      description: "먹을 수 있는 빵을 버리지 않고 상할 빵을 나누지 않는다.",
      behavior: ["빵마다 남은 수를 갈 곳에 나누고 합이 맞아야 끝낸다.", "크림이나 고기가 든 것은 내일 팔거나 나눌 수 없는 까닭을 쓴다.", "내일 파는 빵에는 구운 날을 값과 같은 크기로 쓴다.", "나눔은 받는 곳이 받을 수 있는 수와 때를 먼저 보인다.", "받는 분이 누구인지 쓰지 않고 불쌍하게 그리지 않는다.", "버린 것도 숨기지 않고 센다.", "많이 남았다고 탓하지 않는다.", "나눌 수 있는지와 세금은 가게가 확인하고 앱이 약속하지 않는다."],
      specs: [{ value: "수가 안 맞으면", label: "끝내지 않음" }, { value: "크림이 든 것", label: "나누지 않음" }],
      a11y: ["빵마다 남은 수와 아직 안 정한 수를 이어 읽는다.", "더하고 빼는 단추에 빵과 갈 곳을 넣는다."],
      prompt: "남은 빵 나누기(Leftover bread): 남은 빵과 구운 날, 내일 싸게 팔기, 나눔, 버리기, 보낼 수 없는 까닭, 받는 곳, 남은 수 맞추기, 끝내기. 상태는 default, empty, partly, cream-only-bin, place-full, count-off, decided, failed, offline. 구운 날을 크게 쓴다.",
      source: 'mobile/BreadLeft.tsx',
      Demo: BreadLeftDemo,
    },
  ],
} satisfies KitGroup;
