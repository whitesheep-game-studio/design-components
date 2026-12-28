import type { KitGroup } from '../types';
import { Demo as BouquetAskDemo } from './BouquetAsk';
import { Demo as StemPickerDemo } from './StemPicker';
import { Demo as RibbonWriteDemo } from './RibbonWrite';
import { Demo as FlowerSwapDemo } from './FlowerSwap';
import { Demo as WreathOrderDemo } from './WreathOrder';
import { Demo as SurpriseDropDemo } from './SurpriseDrop';
import { Demo as VaseCareDemo } from './VaseCare';
import { Demo as FlowerCoolerDemo } from './FlowerCooler';

// 꽃집: WSDS 1.41.0 명세 예제.
export default {
  platform: 'mobile',
  group: '꽃집',
  order: 115,
  items: [
    {
      id: "bouquet-ask",
      name: "꽃다발 주문 받기",
      english: "Bouquet ask",
      description: "꽃 이름을 몰라도 부탁할 수 있다.",
      behavior: ["꽃 이름을 묻지 않고 누구에게 왜 주는지 먼저 묻는다.", "쓸 돈마다 몇 송이쯤 되는지 함께 쓰고 비싼 것을 미리 골라 두지 않는다.", "받는 집에 고양이가 있는지 꼭 묻고, 있거나 모르면 백합 종류를 빼고 까닭을 쓴다.", "빛깔은 가게에 맡길 수 있다.", "사진과 똑같지 않을 수 있다고 맡기기 전에 말한다.", "고른 돈으로 하기 어려우면 안 된다고 하지 않고 되는 크기를 쓴다.", "값과 크기는 앱이 넘긴다."],
      specs: [{ value: "고양이가 있는 집", label: "백합 종류를 뺌" }, { value: "쓸 돈", label: "미리 고르지 않음" }],
      a11y: ["묻는 것마다 한 묶음으로 읽는다.", "빼는 꽃이 생기면 까닭과 함께 바로 알린다."],
      prompt: "꽃다발 주문 받기(Bouquet ask): 누구에게 줄지, 쓸 돈과 그 돈으로 되는 크기, 빛깔, 고양이가 있는 집인지, 빼고 싶은 꽃, 카드에 쓸 말, 찾는 때, 맡기기. 상태는 default, empty, asked, cat-home, too-small, no-card, ordered, failed, offline. 고양이가 있는지 묻는다.",
      source: 'mobile/BouquetAsk.tsx',
      Demo: BouquetAskDemo,
    },
    {
      id: "stem-picker",
      name: "꽃 골라 담기",
      english: "Stem picker",
      description: "다 고른 뒤에 값을 보고 놀라지 않는다.",
      behavior: ["꽃마다 어느 나라에서 왔는지 값 옆에 쓴다.", "남은 수보다 더 담기지 않고 까닭을 쓴다.", "싸게 파는 꽃은 며칠이나 볼 수 있는지 함께 쓴다.", "묶는 값과 종이 값은 처음부터 더해 보인다.", "담을 때마다 더한 값을 바꾸고, 더 담으라고 부추기지 않는다.", "다 팔린 꽃은 지우지 않고 없다고 쓴다.", "빛깔은 글로도 쓴다.", "값과 남은 수는 앱이 넘긴다."],
      specs: [{ value: "묶는 값", label: "처음부터 더함" }, { value: "온 곳", label: "값 옆에 씀" }],
      a11y: ["꽃 이름, 온 곳, 값, 담은 수를 이어 읽는다.", "담으면 담은 수와 더한 값을 조용히 알린다."],
      prompt: "꽃 골라 담기(Stem picker): 꽃마다 이름·온 곳·한 송이 값·남은 수·오늘 상태, 하나 더하기와 빼기, 담은 것, 묶는 값, 더한 값, 묶어 달라고 하기. 상태는 default, empty, picked, last-stem, sold-out, half-price, ordered, failed, offline. 묶는 값을 처음부터 보인다.",
      source: 'mobile/StemPicker.tsx',
      Demo: StemPickerDemo,
    },
    {
      id: "ribbon-write",
      name: "리본 글씨 쓰기",
      english: "Ribbon text",
      description: "잘못 쓴 리본이 식장에 걸리지 않는다.",
      behavior: ["축하인지 조문인지 먼저 고르고, 고른 자리에 맞는 말만 보인다.", "자리를 바꾸면 고른 말도 비운다.", "명복이라는 말을 쓰지 않는 집도 있어 다른 말을 같은 크기로 둔다.", "말과 보내는 분을 리본 두 줄 그림으로 보인다.", "글자가 많아 작아지면 뽑기 전에 말하고 줄이지는 않는다.", "이름은 사람이 한 글자씩 본 뒤에만 뽑는다.", "이름을 고쳐 주겠다고 짐작하지 않는다.", "고르는 말과 글자 수는 앱이 넘긴다."],
      specs: [{ value: "뽑기 전에", label: "한 글자씩 봄" }, { value: "자리를 바꾸면", label: "고른 말을 비움" }],
      a11y: ["리본 그림은 오른쪽과 왼쪽에 쓴 말을 글로 읽는다.", "맞지 않는 곳은 칸의 설명으로 읽는다."],
      prompt: "리본 글씨 쓰기(Ribbon text): 축하·조문, 많이 쓰는 말, 보내는 분, 리본 두 줄 그림, 글자 수, 한 글자씩 맞춰 보기, 뽑기. 상태는 default, empty, name-missing, too-long, unread, printed, failed, offline. 이름을 한 글자씩 본다.",
      source: 'mobile/RibbonWrite.tsx',
      Demo: RibbonWriteDemo,
    },
    {
      id: "flower-swap",
      name: "꽃 바꿔도 될지 묻기",
      english: "Flower swap",
      description: "받고 나서 다른 꽃인 것을 알지 않는다.",
      behavior: ["없는 꽃과 까닭을 먼저 쓴다.", "바꿀 꽃마다 빛깔과 값이 어떻게 달라지는지 쓰고, 싸지면 돌려줄 돈을 쓴다.", "더 비싼 꽃으로 바꿔도 돈을 더 받지 않는다.", "다른 날에 받기와 돈 돌려받기를 바꾸기와 같은 크기로 둔다.", "미리 골라 두지 않는다.", "언제까지 답하면 되는지와 답이 없으면 어떻게 하는지 쓰고, 그때 하는 일은 주문할 때 손님이 고른 것이다.", "말없이 바꿔 보내지 않는다.", "한 번 정한 뒤에도 만들기 전이면 바꿀 수 있다."],
      specs: [{ value: "바꾸기", label: "손님이 정함" }, { value: "답이 없으면", label: "주문할 때 고른 대로" }],
      a11y: ["없는 꽃, 바꿀 꽃, 달라지는 것, 값을 이어 읽는다.", "답할 때가 가까우면 한 번만 알린다."],
      prompt: "꽃 바꿔도 될지 묻기(Flower swap): 없는 꽃과 까닭, 바꿀 꽃마다 달라지는 것과 값, 다른 날로, 돈 돌려받기, 답을 기다리는 때, 답이 없을 때 하기로 한 것, 정한 것. 상태는 default, asking, picked, soon, no-reply, refunded, sent, failed, offline. 돈 돌려받기를 같은 크기로 둔다.",
      source: 'mobile/FlowerSwap.tsx',
      Demo: FlowerSwapDemo,
    },
    {
      id: "wreath-order",
      name: "화환 보내기",
      english: "Wreath order",
      description: "받지 않는 식장에 보내거나 모르고 다시 쓴 화환을 사지 않는다.",
      behavior: ["식장이 받는 것을 먼저 보이고 받지 않는 화환은 까닭과 함께 고를 수 없게 한다.", "다시 쓴 화환은 이름 바로 옆에 같은 크기로 \"재사용 화환\"이라고 쓴다.", "값이 왜 다른지도 쓴다.", "식이나 발인 전에 닿을 수 없으면 보내지 않고 다른 길을 쓴다.", "받는 분 이름과 빈소나 식장 방을 꼭 적는다.", "닿으면 사진으로 알린다.", "끝난 뒤 화환을 어떻게 하는지는 받는 분이 정한다.", "크고 비싼 것이 예의라고 하지 않는다.", "식장 규칙과 값은 앱이 넘긴다."],
      specs: [{ value: "다시 쓴 화환", label: "이름 옆에 씀" }, { value: "식장이 안 받으면", label: "고를 수 없음" }],
      a11y: ["화환마다 이름, 새 꽃인지 다시 쓴 꽃인지, 값, 고를 수 없는 까닭을 이어 읽는다."],
      prompt: "화환 보내기(Wreath order): 식장과 식이 있는 때, 식장이 받는 것, 화환마다 새 꽃·다시 쓴 꽃과 값, 닿을 때, 받는 분, 끝난 뒤 하는 일, 보내기. 상태는 default, hall-left, not-accepted, reused, too-late, ordered, arrived, failed, offline. 다시 쓴 화환이라고 크게 쓴다.",
      source: 'mobile/WreathOrder.tsx',
      Demo: WreathOrderDemo,
    },
    {
      id: "surprise-drop",
      name: "깜짝 배달 하기",
      english: "Surprise drop",
      description: "깜짝 선물을 망치지도, 받는 분을 겁주지도 않는다.",
      behavior: ["보낸 분이 말하지 말라고 한 것을 맨 앞에 둔다.", "받는 분께 할 말을 그대로 읽을 수 있게 쓴다.", "누가 보냈는지 물으면 거짓말하지 않고, 말하지 않기로 했다고 하고 가게 번호를 알린다.", "받는 분이 받지 않겠다고 하면 더 권하지 않는다.", "집에 없으면 받는 분이 고른 곳에만 두고, 이웃에게 맡기는 것은 받는 분이 좋다고 할 때만 한다.", "받는 분이 받지 않은 것을 보낸 분께 알리되 까닭을 캐묻지 않는다.", "받는 분 집과 전화번호는 끝나면 화면에서 지운다."],
      specs: [{ value: "누가 보냈는지 물으면", label: "거짓말하지 않음" }, { value: "안 받겠다고 하면", label: "더 권하지 않음" }],
      a11y: ["말하면 안 되는 것을 먼저 읽는다.", "할 말은 한 문장씩 읽는다."],
      prompt: "깜짝 배달 하기(Surprise drop): 보낸 분이 부탁한 것, 말해도 되는 것과 안 되는 것, 받는 분께 할 말, 전화하기, 받음·안 계심·안 받겠다고 함, 둘 곳, 적기. 상태는 default, before, calling, asked-who, not-home, refused, left, handed, failed, offline. 받지 않을 수 있게 한다.",
      source: 'mobile/SurpriseDrop.tsx',
      Demo: SurpriseDropDemo,
    },
    {
      id: "vase-care",
      name: "꽃 오래 보기",
      english: "Vase care",
      description: "받은 꽃을 하루라도 더 본다.",
      behavior: ["오늘 할 것만 보이고 밀린 것을 쌓아 보이지 않는다.", "할 것마다 까닭을 한 줄로 쓴다.", "시든 것은 잘못이 아니라고 하고 그것만 빼게 한다.", "고양이가 있는 집이면 백합 종류를 맨 앞에서 말하고, 먹었거나 꽃가루가 묻었으면 증상을 기다리지 말고 바로 동물병원에 전화하게 한다.", "며칠 가는지는 어림으로 쓰고 약속하지 않는다.", "연속 며칠 같은 것을 세지 않는다.", "다 졌으면 끝내고, 버리는 법을 쓴다."],
      specs: [{ value: "시들면", label: "그것만 뺌" }, { value: "고양이가 먹었으면", label: "바로 전화" }],
      a11y: ["오늘 할 것과 한 것을 이어 읽는다.", "고양이 이야기는 제목으로 찾아갈 수 있다."],
      prompt: "꽃 오래 보기(Vase care): 꽃 이름과 며칠째, 오늘 할 것, 물 갈기, 줄기 자르기, 시든 것 빼기, 두면 안 되는 곳, 고양이가 있을 때, 보내 주기. 상태는 default, first-day, today-left, today-done, wilting, cat-home, finished, offline. 시든 것만 빼게 한다.",
      source: 'mobile/VaseCare.tsx',
      Demo: VaseCareDemo,
    },
    {
      id: "flower-cooler",
      name: "꽃 냉장고 살피기",
      english: "Flower cooler",
      description: "시든 꽃을 팔지 않고 멀쩡한 꽃을 버리지 않는다.",
      behavior: ["먼저 들어온 통을 맨 앞에 둔다.", "날짜만으로 버리게 하지 않고 사람이 보고 고른다.", "추위에 약한 꽃이 찬 곳에 있으면 밖으로 옮기라고 쓴다.", "냉장고가 따뜻하면 통보다 먼저 말한다.", "과일이나 채소를 함께 두지 않게 한다.", "싸게 팔 것은 며칠이나 볼 수 있는지 손님에게 말하게 한다.", "뺀 수는 다음에 들일 수를 정하는 데만 쓰고 사람을 탓하지 않는다.", "알맞은 온도와 날은 앱이 넘긴다."],
      specs: [{ value: "먼저 들어온 통", label: "맨 앞" }, { value: "추위에 약한 꽃", label: "밖으로" }],
      a11y: ["통마다 꽃, 들어온 날, 남은 수, 고른 것을 이어 읽는다.", "온도가 벗어나면 먼저 읽는다."],
      prompt: "꽃 냉장고 살피기(Flower cooler): 냉장고 온도, 통마다 꽃·들어온 날·남은 수, 살핀 결과, 물 갈았는지, 찬 곳에 두면 안 되는 꽃, 뺀 수, 다 살핌. 상태는 default, unchecked, too-warm, wrong-place, some-sale, some-out, done, failed, offline. 사람이 보고 정한다.",
      source: 'mobile/FlowerCooler.tsx',
      Demo: FlowerCoolerDemo,
    },
  ],
} satisfies KitGroup;
