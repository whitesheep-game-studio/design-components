import type { KitGroup } from '../types';
import { Demo as RiceSoakDemo } from './RiceSoak';
import { Demo as WaterFeelDemo } from './WaterFeel';
import { Demo as SteamerLayersDemo } from './SteamerLayers';
import { Demo as RiceMeasureDemo } from './RiceMeasure';
import { Demo as TteokCutDemo } from './TteokCut';
import { Demo as TteokKeepDemo } from './TteokKeep';
import { Demo as FavorBoxDemo } from './FavorBox';
import { Demo as ChokeCareDemo } from './ChokeCare';

// 떡집: WSDS 1.54.0 명세 예제.
export default {
  platform: 'mobile',
  group: '떡집',
  order: 128,
  items: [
    {
      id: "rice-soak",
      name: "쌀 불리기",
      english: "Rice soak",
      description: "덜 불은 쌀을 빻지 않는다.",
      behavior: ["찔 때를 고르면 담글 때와 건질 때를 시각으로 보인다.", "담그지 않았는데 때가 지났으면 시간을 줄이라고 하지 않고 찔 때를 옮기게 한다.", "정한 시간이 되어도 다 불었다고 쓰지 않고 쌀알을 눌러 보게 한다.", "가운데가 딱딱하면 더 담그는 시간을 더한다.", "너무 오래 담겼으면 냄새와 물을 보고 물을 갈게 한다.", "건진 뒤에는 물 빼는 시간을 따로 잰다.", "시간은 쌀과 철마다 달라 앱이 넘긴다."],
      specs: [{ value: "담글 때가 지났으면", label: "찔 때를 옮김" }, { value: "시간이 되면", label: "쌀알을 눌러 봄" }],
      a11y: ["담근 때와 건질 때, 지금 할 일을 읽는다.", "남은 시간은 정한 때에만 읽는다."],
      prompt: "쌀 불리기(Rice soak): 찔 때, 쌀 이름, 담그는 시간, 물 빼는 시간, 시간 줄, 지금 자리, 담갔어요, 건졌어요, 쌀알 눌러 보기, 물 갈기. 상태는 default, planned, soaking, late, enough, hard-grain, draining, long-soak, drained, failed, offline. 찔 때에서 거꾸로 센다.",
      source: 'mobile/RiceSoak.tsx',
      Demo: RiceSoakDemo,
    },
    {
      id: "water-feel",
      name: "물 주기",
      english: "Water feel",
      description: "질어진 가루는 되돌릴 수 없다.",
      behavior: ["처음 줄 물은 가루 무게로 셈해 보이고 한 번에 다 주지 않게 나눈다.", "쥐었다가 가볍게 던져 본 그림 셋에서 고르게 한다.", "바로 부서지면 조금만 더 주고 체를 친 뒤 다시 쥐게 한다.", "잘 뭉치면 물을 그만 준다.", "질면 물을 뺄 수 없으므로 같은 쌀가루를 더 섞게 한다.", "준 물을 모두 더해 쓰고 정한 끝을 넘으면 더 주기를 보이지 않는다.", "다음에 쓰도록 그날 준 물을 남긴다.", "느낌을 점수로 바꾸지 않는다.", "비율과 끝은 앱이 넘긴다."],
      specs: [{ value: "바로 부서지면", label: "조금 주고 다시 쥠" }, { value: "질면", label: "쌀가루를 더 섞음" }],
      a11y: ["고른 느낌과 지금까지 준 물, 다음 할 일을 이어 읽는다."],
      prompt: "물 주기(Water feel): 쌀가루 무게, 준 물, 처음 줄 물, 쥐어 본 그림, 바로 부서져요·뭉쳐요·질어요, 더 줄 물, 체 치기, 물 준 기록. 상태는 default, first, dry, right, wet, added, too-much, sieved, unsure, failed, offline. 조금 주고 다시 쥐어 본다.",
      source: 'mobile/WaterFeel.tsx',
      Demo: WaterFeelDemo,
    },
    {
      id: "steamer-layers",
      name: "시루 안치기",
      english: "Steamer layers",
      description: "가운데만 설익은 떡이 나오지 않는다.",
      behavior: ["켜를 아래부터 하나씩 쌓아 보이고 이름과 두께를 함께 쓴다.", "고물은 색과 무늬로 나눈다.", "켜가 정한 두께보다 두꺼우면 나누게 한다.", "칼금은 찌기 전에만 낼 수 있게 한다.", "시간은 불을 켠 때가 아니라 김이 고르게 오른 때부터 잰다.", "김이 한쪽만 오르면 시간을 재지 않고 새는 틈을 막게 한다.", "시간이 되면 젓가락으로 찔러 본 답을 받고 가루가 묻으면 더 찐다.", "뚜껑은 몸에서 먼 쪽부터 열게 쓴다.", "화면이 불을 켜거나 끄지 않는다.", "두께와 시간은 앱이 넘긴다."],
      specs: [{ value: "김이 한쪽만 오르면", label: "시간을 재지 않음" }, { value: "가루가 묻으면", label: "더 찜" }],
      a11y: ["켜의 이름과 두께, 몇 번째인지, 지금 할 일을 이어 읽는다."],
      prompt: "시루 안치기(Steamer layers): 시루 그림과 켜, 켜 두께, 고물, 쌀가루, 칼금, 김 오르는 곳, 시간, 찔러 보기, 뜸 들이기, 꺼내기. 상태는 default, stacking, thick, scored, waiting-steam, uneven, steaming, sticky, resting, done, failed, offline. 김이 오른 때부터 잰다.",
      source: 'mobile/SteamerLayers.tsx',
      Demo: SteamerLayersDemo,
    },
    {
      id: "rice-measure",
      name: "되와 말",
      english: "Rice measure",
      description: "한 말이 서로 달라 떡이 남거나 모자라지 않는다.",
      behavior: ["손님이 말한 단위를 그대로 남기고 옆에 kg을 함께 쓴다.", "한 말은 가게와 고장마다 다르므로 우리 가게의 한 말을 먼저 보인다.", "kg으로 되묻고 맞아요를 누른 뒤에만 주문으로 보낸다.", "손님의 한 말이 다르면 kg으로 다시 고르게 하고 누가 틀렸다고 쓰지 않는다.", "가져온 쌀은 말로 믿지 않고 달아서 적는다.", "떡의 무게는 어림으로 쓰고 약속하지 않는다.", "찜기에 들어가는 만큼을 넘으면 나누어 찌게 한다.", "정한 kg이 없으면 셈하지 않고 직접 달게 한다.", "한 말의 kg은 앱이 넘긴다."],
      specs: [{ value: "손님의 한 말이 다르면", label: "kg으로 다시 고름" }, { value: "가져온 쌀", label: "달아서 적음" }],
      a11y: ["말한 수와 단위, 바꾼 kg을 한 문장으로 읽는다."],
      prompt: "되와 말(Rice measure): 손님이 말한 수, 되·말·kg, 우리 가게의 한 말, 쌀 kg, 떡 kg 어림, 되묻는 말, 맞아요, 달라요, 직접 달기. 상태는 default, counted, other-mal, asked, agreed, weighed, by-kg, too-much, no-rule, failed, offline. kg으로 되묻는다.",
      source: 'mobile/RiceMeasure.tsx',
      Demo: RiceMeasureDemo,
    },
    {
      id: "tteok-cut",
      name: "떡 자르기",
      english: "Rice cake cut",
      description: "자른 뒤에 모자라지 않는다.",
      behavior: ["가로와 세로 줄을 바꾸면 그림의 칼금과 조각 수, 한 조각의 cm가 함께 바뀐다.", "필요한 수와 견주어 모자라면 자르기를 보이지 않고 줄이나 판을 늘리게 한다.", "줄을 늘려 수만 맞추면 조각이 얼마나 작아지는지 함께 쓴다.", "어르신과 아이가 먹는다고 하면 작게 자르기를 먼저 보인다.", "찰떡이 뜨거우면 식힌 뒤에 자르게 한다.", "자르기 전에 한 문장으로 되묻는다.", "기계로 자를 때는 손을 넣지 말고 멈춘 뒤에 떡을 빼라고 쓴다.", "크기와 판의 수는 앱이 넘긴다."],
      specs: [{ value: "조각이 모자라면", label: "자르기가 없음" }, { value: "어르신이 드시면", label: "작게 자르기가 먼저" }],
      a11y: ["줄 수와 조각 수, 한 조각의 크기, 남거나 모자란 수를 이어 읽는다."],
      prompt: "떡 자르기(Rice cake cut): 떡판 그림, 가로 줄, 세로 줄, 조각 수, 한 조각 크기, 필요한 수, 남는 수, 작게 자르기, 식었는지, 잘랐어요. 상태는 default, planned, enough, short, too-big, small-bite, warm, cut, done, failed, offline. 수와 크기를 함께 보인다.",
      source: 'mobile/TteokCut.tsx',
      Demo: TteokCutDemo,
    },
    {
      id: "tteok-keep",
      name: "떡 두는 법",
      english: "Rice cake keep",
      description: "굳거나 쉰 떡을 먹지 않는다.",
      behavior: ["만든 때를 먼저 쓰고 먹을 때를 고르게 한다.", "오늘 안에 먹지 않으면 냉장이 아니라 냉동을 먼저 보이고 냉장하면 빨리 굳는다고 쓴다.", "고물이나 콩가루가 묻은 떡은 더 짧은 시간을 쓴다.", "굳은 것과 쉰 것을 나누어 묻는다.", "굳은 떡은 데우는 법을, 쉰 냄새가 나면 버리기를 보인다.", "냄새가 괜찮아도 정한 때가 지났으면 먹으라고 하지 않는다.", "냉동했으니 오래 두어도 된다고 쓰지 않는다.", "손님께 보낼 글에는 떡 이름과 만든 때, 둘 곳을 넣는다.", "시간과 떡의 종류는 앱이 넘긴다."],
      specs: [{ value: "내일 뒤에 먹으면", label: "나눠서 냉동" }, { value: "쉰 냄새가 나면", label: "버림" }],
      a11y: ["떡 이름과 만든 때, 둘 곳, 언제까지인지를 이어 읽는다."],
      prompt: "떡 두는 법(Rice cake keep): 떡 이름, 만든 때, 먹을 때, 상온·냉장·냉동, 나눠 싸기, 녹이는 법, 쉰 냄새, 버리기, 글 보내기. 상태는 default, today, tomorrow, later, filling, hardened, thawing, sour, expired, sent, failed, offline. 먹을 때를 먼저 묻는다.",
      source: 'mobile/TteokKeep.tsx',
      Demo: TteokKeepDemo,
    },
    {
      id: "favor-box",
      name: "답례떡 담기",
      english: "Favor box",
      description: "돌릴 때 모자라거나 재료를 모르는 일이 없다.",
      behavior: ["상자의 칸을 하나씩 채우고 빈칸이 있으면 몇 칸인지 쓴다.", "받을 곳마다 수를 적어 더하고 여분은 따로 보인다.", "담은 떡에 든 알레르기 재료를 모두 모아 한 줄로 쓰고 같은 자리에서 다룬 것도 나누어 쓴다.", "떡을 바꾸면 재료 글도 다시 모은다.", "재료를 모르는 떡이 있으면 스티커를 만들지 않고 물어보게 한다.", "만든 때와 언제까지 먹을지가 없으면 다 담았어요를 보이지 않는다.", "스티커의 이름은 쓴 그대로 보이고 고치지 않는다.", "받는 분의 이름을 상자 밖에 쓰지 않는다.", "재료와 때는 앱이 넘긴다."],
      specs: [{ value: "재료를 모르면", label: "스티커를 만들지 않음" }, { value: "떡을 바꾸면", label: "재료 글을 다시 모음" }],
      a11y: ["칸마다 떡 이름을 읽고, 모두 몇 상자인지와 알레르기 재료를 이어 읽는다."],
      prompt: "답례떡 담기(Favor box): 상자 그림과 칸, 떡 고르기, 받을 곳과 수, 여분, 모두 몇 상자, 알레르기 재료, 만든 때와 먹을 때, 스티커 글, 다 담았어요. 상태는 default, picking, full, listed, spare, allergen, no-label, checked, packed, failed, offline. 재료를 모아 상자에 쓴다.",
      source: 'mobile/FavorBox.tsx',
      Demo: FavorBoxDemo,
    },
    {
      id: "choke-care",
      name: "떡이 걸렸을 때",
      english: "Choke care",
      description: "놀란 사람이 다음 할 일을 찾지 않는다.",
      behavior: ["첫 화면은 말이나 기침을 할 수 있는지만 묻는다.", "세게 기침하면 계속 기침하게 두고 곁에서 본다.", "말도 기침도 못 하면 119를 먼저 크게 보이고 그 아래에 등 두드리기 다섯 번을 보인다.", "이어 배 밀어 올리기 다섯 번을 보이고 나올 때까지 번갈아 보인다.", "돌이 안 된 아기는 배를 밀지 않고 등과 가슴으로 바꾼다.", "임신부와 배를 감쌀 수 없는 분은 가슴을 민다.", "의식을 잃으면 가슴 압박으로 바로 옮긴다.", "물을 먹이거나 손가락을 넣으라고 하지 않는다.", "나온 뒤에도 병원에 가게 한다.", "저절로 전화를 걸지 않는다.", "불러올 것이 없어 연결이 끊겨도 보인다.", "차례와 말은 앱이 넘긴다."],
      specs: [{ value: "세게 기침하면", label: "계속 기침하게 둠" }, { value: "돌이 안 된 아기", label: "배를 밀지 않음" }],
      a11y: ["지금 할 일을 바로 크게 읽고, 센 수를 읽는다."],
      prompt: "떡이 걸렸을 때(Choke care): 말할 수 있는지, 기침, 119, 어른·아기·임신부, 등 두드리기, 배 밀어 올리기, 가슴 밀기, 수 세기, 의식 없음, 나왔어요, 작게 잘라 드리는 글. 상태는 default, asking, coughing, call, back-blows, thrusts, infant, chest, unconscious, cleared, tip, offline. 한 화면에 할 일 하나를 둔다.",
      source: 'mobile/ChokeCare.tsx',
      Demo: ChokeCareDemo,
    },
  ],
} satisfies KitGroup;
