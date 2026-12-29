import type { KitGroup } from '../types';
import { Demo as MixCheckDemo } from './MixCheck';
import { Demo as DilutePourDemo } from './DilutePour';
import { Demo as ClothSortDemo } from './ClothSort';
import { Demo as SurfaceTestDemo } from './SurfaceTest';
import { Demo as FloorOrderDemo } from './FloorOrder';
import { Demo as EntryCodeDemo } from './EntryCode';
import { Demo as BrokenItemDemo } from './BrokenItem';
import { Demo as WindowReachDemo } from './WindowReach';

// 청소 업체: WSDS 1.51.0 명세 예제.
export default {
  platform: 'mobile',
  group: '청소 업체',
  order: 125,
  items: [
    {
      id: "mix-check",
      name: "세제 함께 써도 되는지",
      english: "Mix check",
      description: "몸에 나쁜 기체가 나오지 않는다.",
      behavior: ["두 통을 나란히 그리고 함께 쓰면 안 되면 사이를 끊어 보인다.", "쓰면 안 될 때는 적기 단추를 보이지 않고 까닭과 대신 할 일을 쓴다.", "괜찮은 짝도 한 통에 섞으라고 하지 않고 헹군 뒤에 이어 쓴다고 쓴다.", "성분을 모르면 괜찮다고 하지 않고 통의 글을 보라고 쓴다.", "냄새가 나요는 늘 같은 자리에 두고 다시 묻지 않는다.", "누르면 모두 밖으로 나가라는 말이 먼저다.", "다른 것을 부어 없애라고 하지 않는다.", "숨이 차거나 눈이 아프면 119를 먼저 보인다.", "짝의 표는 앱이 넘긴다."],
      specs: [{ value: "모르는 짝", label: "통의 글을 봄" }, { value: "냄새가 나면", label: "다시 묻지 않고 나감" }],
      a11y: ["두 세제의 이름과 함께 써도 되는지, 까닭을 이어서 읽는다.", "나가라는 말은 바로 읽는다."],
      prompt: "세제 함께 써도 되는지(Mix check): 통 두 개의 그림, 방금 쓴 것, 이어서 쓸 것, 함께 써도 되는지와 까닭, 대신 할 일, 냄새가 나요, 나가서 할 일, 119. 상태는 default, follow-ok, never, unknown, noted, smell, called, aired, failed, offline. 모르면 모른다고 쓴다.",
      source: 'mobile/MixCheck.tsx',
      Demo: MixCheckDemo,
    },
    {
      id: "dilute-pour",
      name: "세제 묽히기",
      english: "Dilute pour",
      description: "진하게 타지 않는다.",
      behavior: ["물과 세제의 양을 mL로 쓰고 비율은 작게 함께 쓴다.", "물을 먼저 붓고 세제를 나중에 붓는 차례로 쓴다.", "비율을 모르면 셈하지 않고 통의 글을 보라고 쓴다.", "장갑과 창문, 찬물을 하나씩 고르게 한다.", "더 진하면 더 잘 닦인다고 하지 않는다.", "탄 뒤에는 이름과 탄 때, 버릴 때를 이름표에 쓰게 한다.", "버릴 때가 지나면 쓰지 않는다고 쓴다.", "마실 것을 담던 병에 담지 말라고 늘 쓴다.", "비율과 버릴 때는 앱이 넘긴다."],
      specs: [{ value: "물과 세제", label: "mL로 씀" }, { value: "비율을 모르면", label: "셈하지 않음" }],
      a11y: ["물의 양과 세제의 양을 차례로 읽는다.", "양이 바뀌면 한 번 읽는다."],
      prompt: "세제 묽히기(Dilute pour): 통 그림과 눈금, 닦을 곳, 만들 양, 물과 세제의 양, 먼저 볼 것, 다 탔어요, 이름표에 쓸 것, 버릴 때. 상태는 default, picked, check-missed, made, too-old, no-ratio, failed, offline. 물부터 붓게 쓴다.",
      source: 'mobile/DilutePour.tsx',
      Demo: DilutePourDemo,
    },
    {
      id: "cloth-sort",
      name: "걸레 나누기",
      english: "Cloth sort",
      description: "변기를 닦은 걸레로 부엌을 닦지 않는다.",
      behavior: ["걸레는 색과 무늬, 쓰인 말로 함께 나눈다.", "색만으로 나누지 않는다.", "닦을 곳을 고르면 어느 걸레인지 먼저 쓴다.", "손에 든 것이 다르면 닦기를 보이지 않는다.", "한 번 쓴 걸레는 같은 곳이라도 새것으로 바꾸라고 쓴다.", "다 닦으면 빨 통에 넣었는지 묻고 수를 줄인다.", "깨끗한 것이 없으면 빨기 전에 다시 쓰지 않는다고 쓴다.", "어느 색이 어디인지는 앱이 넘긴다.", "나라와 업체마다 다르다."],
      specs: [{ value: "나누기", label: "색과 무늬와 말로" }, { value: "쓴 걸레", label: "다시 쓰지 않음" }],
      a11y: ["걸레의 이름과 무늬, 닦을 곳, 깨끗한 수를 읽는다."],
      prompt: "걸레 나누기(Cloth sort): 걸레 그림과 이름·무늬, 닦을 곳, 손에 든 걸레, 맞음과 다름, 쓴 걸레, 빨 통에 넣기, 남은 깨끗한 것. 상태는 default, matched, differs, used, wiping, bagged, none-left, failed, offline. 색과 말을 함께 쓴다.",
      source: 'mobile/ClothSort.tsx',
      Demo: ClothSortDemo,
    },
    {
      id: "surface-test",
      name: "안 보이는 곳 먼저 닦기",
      english: "Surface test",
      description: "되돌릴 수 없는 자국을 남기지 않는다.",
      behavior: ["쓰면 안 되는 짝이면 발라 보기를 보이지 않고 대신 쓸 것을 쓴다.", "괜찮은 짝도 안 보이는 곳에 먼저 바른다.", "바른 뒤에는 정한 시간을 세고 끝나기 전에 넓히기를 보이지 않는다.", "마른 뒤에 전과 뒤를 나란히 보고 사람이 고른다.", "화면이 색을 재서 정하지 않는다.", "변했으면 멈추고 물로 닦은 뒤 집주인께 알린다.", "잘 모르겠으면 넓히지 않고 더 말려 다시 본다.", "재질을 모르면 집주인께 여쭙는다.", "짝과 시간은 앱이 넘긴다."],
      specs: [{ value: "먼저", label: "안 보이는 곳" }, { value: "모르겠으면", label: "넓히지 않음" }],
      a11y: ["재질과 세제, 남은 시간을 읽는다.", "시간이 끝나면 한 번 읽는다."],
      prompt: "안 보이는 곳 먼저 닦기(Surface test): 재질, 세제, 쓰면 안 되는 까닭과 대신 쓸 것, 발라 볼 곳, 기다리는 시간, 전과 뒤, 그대로·변함·모르겠음, 넓혀 닦기. 상태는 default, never, to-test, waiting, look, same, changed, unsure, failed, offline. 쓰면 안 되면 대신 쓸 것을 쓴다.",
      source: 'mobile/SurfaceTest.tsx',
      Demo: SurfaceTestDemo,
    },
    {
      id: "floor-order",
      name: "바닥 닦는 차례",
      english: "Floor order",
      description: "젖은 바닥에서 미끄러지지 않는다.",
      behavior: ["문에서 먼 방을 1번으로 하고 문 쪽을 마지막에 둔다.", "젖은 방은 무늬와 말로 함께 보인다.", "안쪽이 남았는데 바깥쪽을 고르면 나올 때 젖은 바닥을 밟는다고 쓰고 고르기는 막지 않는다.", "말랐는지는 시간으로 정하지 않고 사람이 보고 고른다.", "물기가 조금 남아도 젖었다고 본다.", "누가 지나가야 하면 젖은 방의 이름을 먼저 쓰고 마를 때까지 기다리라고 쓴다.", "다 마르면 표지를 치우게 한다.", "표지를 세웠으니 괜찮다고 쓰지 않는다."],
      specs: [{ value: "차례", label: "안쪽부터 문 쪽으로" }, { value: "마름", label: "사람이 보고 고름" }],
      a11y: ["방의 차례와 젖었는지 말랐는지를 읽는다."],
      prompt: "바닥 닦는 차례(Floor order): 집의 방 그림과 차례, 지금 닦을 방, 젖은 방과 마른 방, 닦았어요, 말랐어요, 누가 지나가야 해요, 표지 치우기. 상태는 default, mopping, some-wet, wrong-order, passing, all-dry, sign-away, failed, offline. 젖은 방의 이름을 쓴다.",
      source: 'mobile/FloorOrder.tsx',
      Demo: FloorOrderDemo,
    },
    {
      id: "entry-code",
      name: "현관 번호 받기",
      english: "Entry code",
      description: "번호가 남지 않는다.",
      behavior: ["번호는 정한 시간 전에는 보이지 않고 언제부터 보이는지 쓴다.", "처음에는 가리고 누를 때만 보인다.", "잠깐 뒤에 저절로 가린다.", "베끼기와 보내기, 화면 찍기를 권하지 않는다.", "주소와 번호를 한 화면에 함께 두지 않는다.", "안 열리면 여러 번 눌러 보라고 하지 않고 집주인께 전화한다.", "나올 때 문이 잠겼는지 손으로 당겨 보고 고르게 한다.", "다 끝나면 번호를 지우고 지운 때를 남긴다.", "집주인께는 번호를 바꾸시라고 알린다."],
      specs: [{ value: "번호", label: "누를 때만 보임" }, { value: "끝나면", label: "지우고 바꾸시라고 알림" }],
      a11y: ["번호는 보기를 누른 뒤에만 한 자리씩 읽는다.", "가린 동안에는 가렸다고만 읽는다."],
      prompt: "현관 번호 받기(Entry code): 집 이름과 시간, 가린 번호, 번호 보기, 가리기, 들어갔어요, 안 열려요, 문을 잠갔는지, 지움, 번호를 바꾸시라는 말. 상태는 default, too-early, hidden, shown, wrong, inside, not-locked, erased, failed, offline. 끝나면 바로 지운다.",
      source: 'mobile/EntryCode.tsx',
      Demo: EntryCodeDemo,
    },
    {
      id: "broken-item",
      name: "깨뜨린 것 알리기",
      english: "Broken item",
      description: "집주인이 나중에 혼자 알게 되지 않는다.",
      behavior: ["다친 사람이 없는지를 가장 먼저 묻는다.", "깨진 조각은 손으로 줍지 않는다고 쓴다.", "붙이거나 버리지 않고 모아 두게 한다.", "사진은 물건만 나오게 찍고 집 안의 다른 것은 담지 않는다.", "보낼 말을 미리 보이고 누가 잘못했다는 말을 넣지 않는다.", "원래 그랬는지 모르겠으면 모른다고 그대로 보낸다.", "값을 짐작해서 쓰지 않는다.", "알린 뒤에는 보낸 때와 답을 함께 남긴다.", "물어 줄지는 업체와 집주인이 정하고 이 화면은 정하지 않는다."],
      specs: [{ value: "조각", label: "손으로 줍지 않음" }, { value: "보낼 말", label: "탓하지 않음" }],
      a11y: ["무엇이 어떻게 됐는지와 남은 할 일을 읽는다.", "보내면 보낸 때를 읽는다."],
      prompt: "깨뜨린 것 알리기(Broken item): 무엇이 어떻게 됐는지, 먼저 할 일, 사진, 원래 그랬는지 모름, 보낼 말, 알리기, 답 기다림, 받은 답. 상태는 default, sharp, ready, not-sure, sent, answered, failed, offline. 모르면 모른다고 보낸다.",
      source: 'mobile/BrokenItem.tsx',
      Demo: BrokenItemDemo,
    },
    {
      id: "window-reach",
      name: "높은 창 닦기",
      english: "Window reach",
      description: "창밖으로 몸을 내밀지 않는다.",
      behavior: ["창의 높이와 손이 닿는 높이를 같은 비율로 그린다.", "정한 높이를 넘으면 사다리를 보이지 않고 하지 않는다고 쓴다.", "높은 층의 바깥쪽은 몸을 내밀지 않고 안에서 닦을 수 있는 만큼만 한다.", "사다리는 바닥이 고른지, 붙잡아 줄 사람이 있는지, 안전모를 썼는지, 맨 위 두 칸을 밟지 않는지를 하나씩 고른 뒤에 오른다.", "의자나 창틀에 올라서라고 하지 않는다.", "혼자면 사다리를 쓰지 않는다.", "하지 않은 창은 집주인께 까닭과 함께 알린다.", "높이의 끝은 앱이 넘긴다."],
      specs: [{ value: "정한 높이를 넘으면", label: "하지 않음" }, { value: "바깥쪽", label: "몸을 내밀지 않음" }],
      a11y: ["창의 이름과 높이, 닦는 법을 읽고 하지 않는 까닭을 바로 이어 읽는다."],
      prompt: "높은 창 닦기(Window reach): 창과 사람 키의 그림, 창 고르기, 안쪽·바깥쪽, 닦는 법, 하지 않는 까닭, 사다리에 오르기 전 볼 것, 올라감, 내려옴. 상태는 default, from-floor, ladder, never, outside, check-missed, up, down, failed, offline. 하지 않는 창은 까닭을 쓴다.",
      source: 'mobile/WindowReach.tsx',
      Demo: WindowReachDemo,
    },
  ],
} satisfies KitGroup;
