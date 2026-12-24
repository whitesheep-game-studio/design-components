import type { KitGroup } from '../types';
import { Demo as PlantingCalendarDemo } from './PlantingCalendar';
import { Demo as BedPlannerDemo } from './BedPlanner';
import { Demo as WateringScheduleDemo } from './WateringSchedule';
import { Demo as PlantDiagnosisDemo } from './PlantDiagnosis';
import { Demo as SprayLogDemo } from './SprayLog';
import { Demo as HarvestLogDemo } from './HarvestLog';
import { Demo as FieldWeatherDemo } from './FieldWeather';
import { Demo as MarketPriceDemo } from './MarketPrice';

// 농사·텃밭: WSDS 1.18.0 명세 예제.
export default {
  platform: 'mobile',
  group: '농사·텃밭',
  order: 58,
  items: [
    {
      id: "planting-calendar",
      name: "심는 때 달력",
      english: "Planting calendar",
      description: "내 지역에서 이번 달에 심을 것을 안다.",
      behavior: ["고른 달에 심을 것을 제목에 쓰고 맨 위에 둔다.", "심을 것이 없으면 다음에 심을 것과 달을 쓴다.", "막대와 함께 \"심기 3~4월\"처럼 달을 글로도 쓴다.", "지역마다 다른 때를 쓴다.", "서리를 확인하라고 쓴다."],
      specs: [{ value: "이번 달", label: "먼저 보임" }, { value: "막대와 글", label: "달을 쓰는 법" }],
      a11y: ["막대는 숨기고 달을 글로 읽힌다.", "지역과 알림은 눌림 상태가 있는 버튼이다.", "알림 버튼 이름에 작물을 넣는다."],
      prompt: "심는 때 달력(Planting calendar): 지금 심을 것, 지역과 달 고르기, 작물마다 심는 달과 거두는 달, 열두 달 막대, 알림. 상태는 default, none-now, reminder-on, loading, error. 지역과 달을 함께 쓴다.",
      source: 'mobile/PlantingCalendar.tsx',
      Demo: PlantingCalendarDemo,
    },
    {
      id: "bed-planner",
      name: "텃밭 자리 짜기",
      english: "Bed planner",
      description: "그늘과 이어짓기를 보며 작은 밭의 자리를 짠다.",
      behavior: ["칸을 고르고 심을 것을 고르는 두 걸음으로 심는다.", "북쪽과 남쪽을 늘 쓴다.", "키가 큰 것이 북쪽 칸을 가리거나 작년과 같은 과이면 까닭과 고칠 길을 쓴다.", "알리기만 하고 막지는 않는다.", "바꾼 것은 되돌릴 수 있다."],
      specs: [{ value: "칸, 그다음 작물", label: "심는 법" }, { value: "알리되 막지 않음", label: "볼 것" }],
      a11y: ["칸 이름에 줄, 칸, 작물, 볼 것이 있는지를 넣는다.", "끌지 않고 눌러서 심는다.", "심은 뒤 그 칸으로 초점을 돌려준다."],
      prompt: "텃밭 자리 짜기(Bed planner): 북쪽과 남쪽, 칸, 심을 것 고르기, 볼 것 목록, 비우기, 되돌리기. 상태는 default, cell-selected, has-warning, undone, loading, error. 까닭과 고칠 길을 함께 쓴다.",
      source: 'mobile/BedPlanner.tsx',
      Demo: BedPlannerDemo,
    },
    {
      id: "watering-schedule",
      name: "물 주기",
      english: "Watering schedule",
      description: "날짜와 흙, 비를 함께 보고 물을 준다.",
      behavior: ["날이 됐다고 바로 주게 하지 않고 흙을 먼저 만져 보게 한다.", "축축하면 내일 다시 본다.", "비가 오면 바깥 것만 미루고 집 안의 화분은 그대로 둔다.", "며칠 늦었다고 나무라지 않는다.", "적은 것은 되돌릴 수 있다."],
      specs: [{ value: "흙 먼저", label: "주기 전에" }, { value: "바깥 것만", label: "비 오면 미룸" }],
      a11y: ["버튼 이름에 곳을 넣는다.", "미룬 까닭을 글로 쓴다.", "바뀐 것은 조용히 알린다."],
      prompt: "물 주기(Watering schedule): 오늘 볼 곳, 곳마다 마지막으로 준 날, 물 줬어요, 아직 축축해요, 비 소식, 되돌리기. 상태는 due, watered, still-wet, rain-delayed, waiting-to-send, loading, empty, offline, error. 흙을 만져 보라고 쓴다.",
      source: 'mobile/WateringSchedule.tsx',
      Demo: WateringScheduleDemo,
    },
    {
      id: "plant-diagnosis",
      name: "아픈 잎 살피기",
      english: "Plant diagnosis",
      description: "아픈 잎을 보고 무엇을 확인하고 먼저 할지 안다.",
      behavior: ["이름 하나로 단정하지 않고 그럴 수 있는 것을 셋까지 쓴다.", "하나마다 확인할 것을 묻는다.", "맞다고 한 뒤에 먼저 할 일을 보인다.", "약 이름을 권하지 않는다.", "모르겠으면 물어볼 곳을 알린다."],
      specs: [{ value: "셋까지", label: "그럴 수 있는 것" }, { value: "권하지 않음", label: "약" }],
      a11y: ["보이는 것은 눌림 상태가 있는 버튼이다.", "몇 가지일 수 있는지 알린다.", "먼저 할 일은 열릴 때 읽는다."],
      prompt: "아픈 잎 살피기(Plant diagnosis): 보이는 것 고르기, 그럴 수 있는 것들, 확인할 것, 맞아요, 먼저 할 일, 물어볼 곳. 상태는 default, one-cause, many-causes, confirmed, loading, offline, error. 확실하지 않다고 쓴다.",
      source: 'mobile/PlantDiagnosis.tsx',
      Demo: PlantDiagnosisDemo,
    },
    {
      id: "spray-log",
      name: "약 뿌린 기록",
      english: "Spray log",
      description: "약을 적고 언제부터 거둬도 되는지 안다.",
      behavior: ["거둘 수 있는 날을 가장 크게 쓴다.", "약이 여러 가지면 가장 늦은 날을 따른다.", "그 작물에 쓰는 약이 아니거나 올해 횟수를 다 썼으면 고를 수 없고 까닭을 쓴다.", "날과 횟수는 약 봉지를 따르라고 쓴다.", "오늘 적은 것만 지울 수 있다."],
      specs: [{ value: "가장 늦은 날", label: "거둘 수 있는 날" }, { value: "약 봉지", label: "따를 것" }],
      a11y: ["고를 수 없는 까닭을 이름 곁에서 읽는다.", "적으면 거둘 수 있는 날 제목으로 초점을 옮긴다.", "기다리는 때를 색과 글로 함께 쓴다."],
      prompt: "약 뿌린 기록(Spray log): 거둘 수 있는 날, 남은 날, 뿌린 약과 날과 횟수, 오늘 뿌린 약 적기, 쓸 수 없는 까닭. 상태는 waiting, ready, not-for-crop, limit-reached, adding, removed, loading, offline, error. 거둘 수 있는 날을 먼저 쓴다.",
      source: 'mobile/SprayLog.tsx',
      Demo: SprayLogDemo,
    },
    {
      id: "harvest-log",
      name: "거둔 기록",
      english: "Harvest log",
      description: "올해 무엇을 얼마나 거뒀는지 안다.",
      behavior: ["작물, 무게, 간 곳 셋만 묻는다.", "작물마다 더해서 많은 것부터 쓴다.", "막대 옆에 무게를 글로 쓴다.", "1,000g이 넘으면 kg으로 쓴다.", "지운 것은 되돌릴 수 있다."],
      specs: [{ value: "셋만", label: "묻는 것" }, { value: "많은 것부터", label: "차례" }],
      a11y: ["막대는 숨기고 작물과 무게를 글로 읽힌다.", "지우기 버튼 이름에 날, 작물, 무게를 넣는다."],
      prompt: "거둔 기록(Harvest log): 모두 더한 무게, 작물마다 막대, 작물·무게·간 곳 적기, 적은 것 목록, 지우기, 되돌리기. 상태는 default, added, removed, undone, loading, empty, offline, error. 세 가지만 묻는다.",
      source: 'mobile/HarvestLog.tsx',
      Demo: HarvestLogDemo,
    },
    {
      id: "field-weather",
      name: "밭 날씨",
      english: "Field weather",
      description: "오늘 밤 서리가 내리는지, 언제 약을 뿌릴 수 있는지 안다.",
      behavior: ["온도보다 무슨 일이 생기는지를 먼저 쓴다.", "해 지기 전처럼 언제까지 할지 쓴다.", "약을 뿌릴 수 없는 때는 추위, 바람, 비 가운데 까닭을 쓴다.", "언제 나온 예보인지 늘 쓴다.", "낮은 땅은 더 추울 수 있다고 쓴다."],
      specs: [{ value: "할 일 먼저", label: "서리가 오면" }, { value: "까닭", label: "약을 못 뿌리면" }],
      a11y: ["할 일은 체크박스다.", "표에는 이름과 줄 머리가 있다.", "서리는 색과 그림, 글로 함께 알린다."],
      prompt: "밭 날씨(Field weather): 서리 알림, 언제 몇 도인지, 할 일, 때마다 온도와 바람, 약 뿌리기, 예보한 때. 상태는 frost, calm, prepared, loading, offline, error. 할 일을 함께 쓴다.",
      source: 'mobile/FieldWeather.tsx',
      Demo: FieldWeatherDemo,
    },
    {
      id: "market-price",
      name: "도매시장 값",
      english: "Market price",
      description: "등급마다 오늘 값과 어제보다 바뀐 만큼을 안다.",
      behavior: ["어느 시장의 언제 값인지 제목 아래에 쓴다.", "오르고 내린 것은 화살표와 말로 쓰고 좋고 나쁜 색을 쓰지 않는다.", "거래가 없으면 0원 대신 없었다고 쓴다.", "경매 전이면 어제 값이라고 쓴다.", "손에 남는 돈과 다르다고 쓴다."],
      specs: [{ value: "시장과 때", label: "늘 쓰는 것" }, { value: "말과 화살표", label: "오르내림" }],
      a11y: ["표에 이름과 단위가 있다.", "바뀐 만큼을 \"올랐어요\"처럼 말로 읽는다.", "단위는 눌림 상태가 있는 버튼이다."],
      prompt: "도매시장 값(Market price): 작물, 시장과 경매 때, 등급마다 값, 바뀐 만큼, 상자와 1kg 바꾸기, 거래 없음. 상태는 default, per-kilogram, no-trade, before-auction, loading, offline, error. 시장과 때를 늘 쓴다.",
      source: 'mobile/MarketPrice.tsx',
      Demo: MarketPriceDemo,
    },
  ],
} satisfies KitGroup;
