import type { KitGroup } from '../types';
import { Demo as GateOpenDemo } from './GateOpen';
import { Demo as PlateFixDemo } from './PlateFix';
import { Demo as LiftLoadDemo } from './LiftLoad';
import { Demo as FullSignDemo } from './FullSign';
import { Demo as ChargeBayDemo } from './ChargeBay';
import { Demo as KeyRackDemo } from './KeyRack';
import { Demo as ScrapeNoteDemo } from './ScrapeNote';
import { Demo as FloodGateDemo } from './FloodGate';

// 주차장 운영: WSDS 1.50.0 명세 예제.
export default {
  platform: 'mobile',
  group: '주차장 운영',
  order: 124,
  items: [
    {
      id: "gate-open",
      name: "차단기 열기",
      english: "Gate open",
      description: "차단봉이 차나 사람 위로 내려오지 않는다.",
      behavior: ["호출이 온 곳과 기다린 시간을 먼저 쓴다.", "열기는 다시 묻지 않는다.", "내리기는 아래에 차나 사람이 없을 때만 보인다.", "아래가 안 보이면 내리지 않고 가서 본다고 쓴다.", "까닭은 연 뒤에 적는다.", "고장이면 열어 두고 몇 대가 지났는지 센다.", "끊기면 차단기를 손으로 여는 법과 자리를 쓴다.", "기다린 사람 탓으로 쓰지 않는다.", "연 때와 까닭을 남기고 차 번호는 가운데를 가린다."],
      specs: [{ value: "열기", label: "다시 묻지 않음" }, { value: "내리기", label: "아래가 비었을 때만" }],
      a11y: ["어느 차단기에서 왜 불렀는지, 열렸는지 닫혔는지를 읽는다.", "아래에 무엇이 있으면 바로 읽는다."],
      prompt: "차단기 열기(Gate open): 호출한 곳과 까닭, 차단기 그림, 아래에 있는 차와 사람, 열기, 열어 두기, 내리기, 까닭 적기. 상태는 default, opened, under, held, lowered, noted, failed, offline. 아래가 비었을 때만 내린다.",
      source: 'mobile/GateOpen.tsx',
      Demo: GateOpenDemo,
    },
    {
      id: "plate-fix",
      name: "번호판 바로잡기",
      english: "Plate fix",
      description: "다른 차에 요금이 붙지 않는다.",
      behavior: ["사진을 읽은 글자보다 위에 둔다.", "흐린 글자는 밑줄과 말로 함께 알린다.", "한 글자씩 고치고 나머지는 그대로 둔다.", "고치면 들어온 차 가운데 맞는 차를 들어온 때와 함께 보인다.", "맞는 차가 없으면 새로 들어온 차로 적지 않고 들어온 때를 손님께 여쭙는다.", "안 읽히면 짐작해서 채우지 않는다.", "고치기 전 번호와 고친 때를 남긴다.", "사진에 다른 차나 사람이 보이면 가린다.", "정한 날이 지나면 사진을 지운다."],
      specs: [{ value: "흐린 글자", label: "밑줄과 말로" }, { value: "안 읽히면", label: "짐작하지 않음" }],
      a11y: ["읽은 번호를 한 글자씩 읽고 어느 글자가 흐린지 알린다."],
      prompt: "번호판 바로잡기(Plate fix): 번호판 사진, 읽은 글자와 흐린 글자, 글자 고치기, 비슷한 들어온 차, 이 차가 맞음, 못 읽음, 고침. 상태는 default, fixing, matched, no-match, unreadable, saved, failed, offline. 흐린 글자만 고치게 한다.",
      source: 'mobile/PlateFix.tsx',
      Demo: PlateFixDemo,
    },
    {
      id: "lift-load",
      name: "기계식 주차 넣기",
      english: "Lift load",
      description: "사람이 안에 있을 때 움직이지 않는다.",
      behavior: ["차의 길이와 너비, 높이, 무게를 칸의 값과 나란히 쓴다.", "하나라도 넘으면 움직이기를 보이지 않고 어디로 갈지 쓴다.", "무게는 사람과 짐을 뺀 값인지 쓴다.", "탄 사람이 모두 내렸는지, 안에 사람과 동물이 없는지, 거울을 접고 브레이크를 채웠는지를 눈으로 보고 고르게 한다.", "감지기만 믿지 않는다.", "움직이는 동안 멈추기를 가장 크게 두고 다시 묻지 않는다.", "멈춘 뒤에는 안을 살피기 전에 다시 움직이지 않는다.", "사람이 갇히면 119를 먼저 보인다.", "칸의 값은 앱이 넘긴다."],
      specs: [{ value: "넘으면", label: "움직이지 않음" }, { value: "멈추기", label: "다시 묻지 않음" }],
      a11y: ["차와 칸의 값을 짝지어 읽고 넘는 것을 먼저 읽는다.", "움직이면 움직인다고 바로 읽는다."],
      prompt: "기계식 주차 넣기(Lift load): 차와 칸의 크기 그림, 길이·너비·높이·무게, 들어갈 수 없는 까닭, 먼저 볼 것, 움직이기, 멈추기. 상태는 default, fits, too-big, person, moving, stopped, stored, failed, offline. 넘는 값을 그대로 쓴다.",
      source: 'mobile/LiftLoad.tsx',
      Demo: LiftLoadDemo,
    },
    {
      id: "full-sign",
      name: "만차 표지판",
      english: "Full sign",
      description: "자리가 없는데 들어오지 않는다.",
      behavior: ["표지판에 보일 말을 그대로 크게 그린다.", "층마다 빈자리는 수로 쓰고 색만으로 나누지 않는다.", "장애인 자리와 충전 자리는 따로 센다.", "센 수와 다르면 직접 세어 고치고 고친 때를 쓴다.", "자리가 몇 남지 않으면 만차로 바꿀지 묻고 저절로 바꾸지 않는다.", "만차에는 가까운 다른 주차장을 함께 쓸 수 있다.", "안에 있던 차가 나가 자리가 생겨도 기다리는 차가 먼저다.", "표지판이 답하지 않으면 지금 무엇이 보이는지 모른다고 쓴다."],
      specs: [{ value: "표지판의 말", label: "그대로 크게" }, { value: "만차로", label: "사람이 바꿈" }],
      a11y: ["표지판에 보이는 말과 층마다 빈자리를 읽는다.", "바뀌면 바뀐 말을 한 번 읽는다."],
      prompt: "만차 표지판(Full sign): 길가 표지판 그림, 층마다 빈자리, 세어 본 수로 고치기, 만차로 바꾸기, 자리 있음으로 바꾸기, 기다리는 차. 상태는 default, nearly, full, recount, reopened, saved, failed, offline. 표지판에 보일 말을 그대로 보인다.",
      source: 'mobile/FullSign.tsx',
      Demo: FullSignDemo,
    },
    {
      id: "charge-bay",
      name: "충전 자리 지키기",
      english: "Charge bay",
      description: "충전이 필요한 차가 자리를 쓴다.",
      behavior: ["세운 시간과 정한 시간을 막대와 수로 함께 쓴다.", "정한 시간은 빠른 충전과 느린 충전, 차의 종류마다 다르며 앱이 넘긴다.", "세지 않는 시간이 있으면 뺀 시간을 쓴다.", "넘기 전에 먼저 알린다.", "부탁은 부드러운 말로 하고 보낼 말을 미리 보인다.", "한 번 보내면 정한 시간 안에 또 보내지 않는다.", "신고는 저절로 하지 않고 과태료로 겁주지 않는다.", "충전하지 않는 차가 있으면 까닭을 먼저 여쭙는다.", "차 번호는 가운데를 가린다."],
      specs: [{ value: "넘기 전에", label: "먼저 알림" }, { value: "신고", label: "저절로 하지 않음" }],
      a11y: ["자리 번호와 세운 시간, 정한 시간까지 남은 시간을 읽는다."],
      prompt: "충전 자리 지키기(Charge bay): 자리 그림, 세운 시간과 정한 시간, 충전 끝남, 부탁 보내기, 보낸 때, 옮김, 기다리는 차. 상태는 default, fine, finished, over, asked, moved, not-ev, failed, offline. 넘기 전에 먼저 알린다.",
      source: 'mobile/ChargeBay.tsx',
      Demo: ChargeBayDemo,
    },
    {
      id: "key-rack",
      name: "맡은 차 열쇠",
      english: "Key rack",
      description: "열쇠와 차가 바뀌지 않는다.",
      behavior: ["손님이 부른 차를 부른 차례로 위에 둔다.", "표 번호와 걸이 자리, 세운 곳을 함께 크게 쓴다.", "내주기 전에 표의 번호와 열쇠의 번호를 둘 다 읽었는지 고르게 한다.", "다르면 내주지 않는다.", "표를 잃어버렸으면 맡길 때 적은 것으로 여쭙고 맞는 까닭을 남긴다.", "신분증을 찍거나 보관하지 않는다.", "걸이가 비었는데 차가 있으면 누가 마지막으로 가져갔는지가 아니라 언제 나갔는지를 쓴다.", "열쇠 이름표에 차 번호와 이름을 쓰지 않는다.", "차 안의 물건은 묻지 않고 귀중품은 가져가시라고 맡을 때 말한다."],
      specs: [{ value: "내주기 전에", label: "두 번호를 읽음" }, { value: "이름표에", label: "차 번호 없음" }],
      a11y: ["표 번호와 걸이 자리, 세운 곳을 읽는다.", "부른 차가 생기면 한 번 읽는다."],
      prompt: "맡은 차 열쇠(Key rack): 걸이 그림, 표 번호와 자리, 세운 곳, 표 보기, 표를 잃어버림, 확인할 것, 가지러 감, 내줌. 상태는 default, called, matched, lost-ticket, fetching, handed, empty-hook, failed, offline. 두 번호를 함께 읽게 한다.",
      source: 'mobile/KeyRack.tsx',
      Demo: KeyRackDemo,
    },
    {
      id: "scrape-note",
      name: "긁힘 알림 받기",
      english: "Scrape note",
      description: "영상이 지워지기 전에 지킨다.",
      behavior: ["영상이 지워지는 날을 먼저 쓰고 지키기를 가장 앞에 둔다.", "어디가 긁혔는지는 차 그림에서 고르고 이름으로도 고를 수 있다.", "세운 때와 본 때를 받아 볼 영상의 사이를 정한다.", "영상을 보여 달라는 말에 답할 날을 센다.", "경찰에 먼저 말해야 한다고 하지 않는다.", "다른 사람과 다른 차 번호는 가리고 보여 준다.", "누가 그랬는지 단정하지 않는다.", "주차장은 책임이 없다고 쓰지 않는다.", "지워졌으면 지워진 날을 그대로 쓰고 다른 길을 알린다.", "날수는 앱이 넘긴다."],
      specs: [{ value: "영상", label: "먼저 지킴" }, { value: "다른 사람", label: "가리고 보여 줌" }],
      a11y: ["영상이 지워지는 날과 답할 날, 고른 곳을 읽는다."],
      prompt: "긁힘 알림 받기(Scrape note): 차 그림과 긁힌 곳, 세운 때와 본 때, 영상 지키기, 지워지는 날, 답할 날, 가릴 것, 경찰과 보험. 상태는 default, placed, kept, expired, answered, police, failed, offline. 지워지기 전에 먼저 지킨다.",
      source: 'mobile/ScrapeNote.tsx',
      Demo: ScrapeNoteDemo,
    },
    {
      id: "flood-gate",
      name: "물막이와 대피",
      english: "Flood gate",
      description: "아무도 차를 가지러 내려가지 않는다.",
      behavior: ["물이 들어왔어요 단추를 늘 같은 자리에 가장 크게 둔다.", "누르면 다시 묻지 않고 들어오는 문을 막고 내보내는 말을 보인다.", "차를 옮기라고 하지 않는다.", "방송할 말은 차를 두고 계단으로 나가라는 말 하나로 쓴다.", "승강기와 기계식 주차를 멈춘다.", "물막이는 물이 오기 전에 입구마다 세우고 하나씩 고른다.", "층마다 비었는지는 화면과 방송으로만 보고 사람이 내려가 확인하지 않는다.", "모르는 층은 모른다고 쓰고 119에 알린다.", "물이 빠져도 소방과 전기를 살피기 전에는 열지 않는다.", "높이와 순서는 앱이 넘긴다."],
      specs: [{ value: "물이 들어오면", label: "차를 두고 나감" }, { value: "모르는 층", label: "119에 알림" }],
      a11y: ["지금 할 일 하나와 물이 들어온 입구를 바로 읽는다.", "층마다 비었는지를 읽는다."],
      prompt: "물막이와 대피(Flood gate): 입구마다 물막이 그림, 비와 물 높이, 물막이 세우기, 물이 들어옴, 모두 내보내기, 방송할 말, 119, 층마다 비었는지. 상태는 default, watch, boards-up, water-in, evacuating, clear, unsure-floor, failed, offline. 차를 두고 나가라고 쓴다.",
      source: 'mobile/FloodGate.tsx',
      Demo: FloodGateDemo,
    },
  ],
} satisfies KitGroup;
