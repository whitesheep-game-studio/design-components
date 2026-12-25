import type { KitGroup } from '../types';
import { Demo as WeatherNowDemo } from './WeatherNow';
import { Demo as HourlyForecastDemo } from './HourlyForecast';
import { Demo as WeeklyForecastDemo } from './WeeklyForecast';
import { Demo as RainSoonDemo } from './RainSoon';
import { Demo as TyphoonTrackDemo } from './TyphoonTrack';
import { Demo as SunMoonDemo } from './SunMoon';
import { Demo as TideTableDemo } from './TideTable';
import { Demo as ActivityWeatherDemo } from './ActivityWeather';

// 날씨: WSDS 1.23.0 명세 예제.
export default {
  platform: 'mobile',
  group: '날씨',
  order: 75,
  items: [
    {
      id: "weather-now",
      name: "지금 날씨",
      english: "Weather now",
      description: "나가기 전에 무엇을 챙길지 안다.",
      behavior: ["기온 옆에 오늘 할 준비를 한 줄로 쓴다.", "느끼는 온도가 많이 다르면 함께 쓴다.", "언제 어디서 잰 것인지 쓴다.", "오래된 값이면 지금이라고 하지 않는다.", "위치를 못 쓰면 곳을 고르게 한다."],
      specs: [{ value: "한 줄", label: "오늘 할 준비" }, { value: "함께", label: "잰 때와 곳" }],
      a11y: ["기온은 \"영하 2도\"로 읽는다.", "하늘 그림은 글과 함께 쓴다.", "새로 받아도 초점을 옮기지 않는다."],
      prompt: "지금 날씨(Weather now): 곳, 기온과 느끼는 온도, 하늘, 오늘 한 줄, 비·바람·습도, 잰 때, 곳 바꾸기. 상태는 default, rain, snow, stale, no-location, loading, offline, error. 챙길 것을 한 줄로 쓴다.",
      source: 'mobile/WeatherNow.tsx',
      Demo: WeatherNowDemo,
    },
    {
      id: "hourly-forecast",
      name: "시간별 날씨",
      english: "Hourly forecast",
      description: "나갈 때와 돌아올 때를 정한다.",
      behavior: ["큰 변화를 먼저 한 줄로 쓴다.", "비 올 확률과 비의 양을 나눠 쓴다.", "확률이 높아도 많이 온다는 뜻이 아니다.", "옆으로 미는 띠에는 더 있다는 표시를 하고 표로도 준다.", "밤 열두 시를 넘으면 날짜를 쓴다."],
      specs: [{ value: "나눠서", label: "확률과 양" }, { value: "표로도", label: "같은 내용" }],
      a11y: ["시간마다 한 항목으로 \"오후 3시, 비, 4도, 확률 60%\"로 읽는다.", "띠는 화살표로 움직인다."],
      prompt: "시간별 날씨(Hourly forecast): 시간마다 하늘·기온·비 올 확률과 양, 해 지는 때, 큰 변화 한 줄, 표로 보기. 상태는 default, rain-coming, big-drop, table-view, loading, offline, error. 큰 변화를 먼저 쓴다.",
      source: 'mobile/HourlyForecast.tsx',
      Demo: HourlyForecastDemo,
    },
    {
      id: "weekly-forecast",
      name: "한 주 날씨",
      english: "Weekly forecast",
      description: "빨래와 나들이 날을 고른다.",
      behavior: ["막대는 한 주의 가장 낮은 값과 높은 값에 맞춰 견주게 한다.", "오늘과 내일은 이름으로 쓴다.", "뒤쪽 날은 바뀔 수 있다고 쓴다.", "하루를 누르면 오전과 오후를 나눠 보인다."],
      specs: [{ value: "한 주에 맞춤", label: "온도 막대" }, { value: "덜 맞음", label: "뒤쪽 날" }],
      a11y: ["날마다 한 항목이고 최저와 최고를 글로 읽는다.", "펼침 상태를 알린다.", "막대만으로 견주게 하지 않는다."],
      prompt: "한 주 날씨(Weekly forecast): 날마다 요일·하늘·비 올 확률·최저와 최고 막대, 뒤로 갈수록 덜 맞음, 하루 펼치기. 상태는 default, expanded, uncertain, loading, offline, error. 덜 맞는 날을 말한다.",
      source: 'mobile/WeeklyForecast.tsx',
      Demo: WeeklyForecastDemo,
    },
    {
      id: "rain-soon",
      name: "곧 올 비",
      english: "Rain soon",
      description: "지금 나갈지 잠깐 기다릴지 정한다.",
      behavior: ["\"12분 뒤에 비가 와요\"처럼 때를 먼저 쓴다.", "세기는 약한 비·비·강한 비로 쓰고 그 뜻을 준다.", "어림이라고 쓴다.", "받은 지 오래되면 때를 말하지 않는다.", "그칠 때를 알면 함께 쓴다."],
      specs: [{ value: "먼저", label: "몇 분 뒤" }, { value: "어림", label: "예보" }],
      a11y: ["막대는 글 한 줄로도 읽힌다.", "비가 시작한다는 알림은 한 번만 한다."],
      prompt: "곧 올 비(Rain soon): 언제 시작하고 그치는지, 분마다 세기 막대, 세기 이름, 기다리면 되는 때, 받은 때. 상태는 no-rain, starting, raining, stopping, stale, snow, loading, offline, error. 때를 먼저 쓴다.",
      source: 'mobile/RainSoon.tsx',
      Demo: RainSoonDemo,
    },
    {
      id: "typhoon-track",
      name: "태풍 길",
      english: "Typhoon track",
      description: "미리 준비하고 넘겨짚지 않는다.",
      behavior: ["가장 가까운 때와 거리를 먼저 쓴다.", "범위는 태풍의 크기가 아니라 중심이 있을 수 있는 자리라고 쓴다.", "범위 밖이어도 비바람이 있을 수 있다고 쓴다.", "언제 나온 예보인지 쓴다.", "바람의 세기는 받은 값 그대로 쓴다."],
      specs: [{ value: "70%", label: "중심이 있을 범위" }, { value: "똑같이", label: "지도와 목록" }],
      a11y: ["지도의 내용을 시각마다의 목록으로 똑같이 준다.", "범위의 뜻을 글로 읽는다.", "색과 무늬를 함께 쓴다."],
      prompt: "태풍 길(Typhoon track): 우리 동네에 가장 가까운 때와 거리, 지도 위 길, 70% 범위, 시각마다 자리·바람, 지금 할 일. 상태는 default, approaching, nearest, passed, no-typhoon, stale, loading, offline, error. 범위의 뜻을 쓴다.",
      source: 'mobile/TyphoonTrack.tsx',
      Demo: TyphoonTrackDemo,
    },
    {
      id: "sun-moon",
      name: "해와 달",
      english: "Sun and moon",
      description: "밝을 때 할 일을 맞춘다.",
      behavior: ["지금 낮이면 해 지기까지 남은 때를 가장 크게 쓴다.", "어제보다 길어졌는지 분으로 쓴다.", "달은 그림과 이름, 밝은 정도를 함께 쓴다.", "산과 건물에 가려 더 일찍 어두울 수 있다고 쓴다.", "해가 지지 않거나 뜨지 않는 곳도 말로 쓴다."],
      specs: [{ value: "가장 크게", label: "남은 낮" }, { value: "이름과 함께", label: "달 모양" }],
      a11y: ["그림은 꾸밈이고 때는 글로 읽는다.", "날을 바꾸면 날짜를 알린다."],
      prompt: "해와 달(Sun and moon): 해 뜨는 때와 지는 때, 남은 낮, 낮의 길이와 어제와의 차이, 달 모양과 이름, 날 바꾸기. 상태는 before-sunrise, day, after-sunset, other-day, polar, loading, error. 남은 낮을 쓴다.",
      source: 'mobile/SunMoon.tsx',
      Demo: SunMoonDemo,
    },
    {
      id: "tide-table",
      name: "물때표",
      english: "Tide table",
      description: "갯벌에서 돌아올 때를 놓치지 않는다.",
      behavior: ["지금 물이 차는지 빠지는지를 먼저 쓴다.", "물이 가장 빠진 때를 지나면 바로 차기 시작한다고 쓰고 그때를 알림으로 맞추게 한다.", "날씨에 따라 실제와 다를 수 있다고 쓴다.", "들어가도 안전하다고 쓰지 않는다.", "높이는 어느 곳의 값인지 쓴다."],
      specs: [{ value: "먼저", label: "차는지 빠지는지" }, { value: "알림", label: "가장 빠진 때" }],
      a11y: ["곡선은 때와 높이의 목록으로도 준다.", "알림을 맞추면 때를 읽는다.", "색만으로 차고 빠짐을 나누지 않는다."],
      prompt: "물때표(Tide table): 지금 차는 중·빠지는 중, 다음 물때, 하루 네 번의 때와 높이, 곡선, 나와야 할 때 알림, 곳과 날. 상태는 rising, falling, turn-soon, leave-now, other-day, loading, offline, error. 돌아올 때를 알림으로 준다.",
      source: 'mobile/TideTable.tsx',
      Demo: TideTableDemo,
    },
    {
      id: "activity-weather",
      name: "하기 좋은 때",
      english: "Activity weather",
      description: "빨래와 산책을 날씨에 맞춘다.",
      behavior: ["언제부터 언제까지인지 먼저 쓰고 까닭을 붙인다.", "좋은 때가 없으면 없다고 쓰고 다음 날을 보인다.", "셋으로만 나눈다.", "기준이 무엇인지 보이고 고칠 수 있다.", "건강에 좋다거나 안전하다고 쓰지 않는다."],
      specs: [{ value: "셋", label: "단계" }, { value: "고칠 수 있음", label: "기준" }],
      a11y: ["시간마다 단계와 까닭을 글로 읽는다.", "단계는 그림과 글, 무늬로 나눈다.", "고른 일은 눌림 상태로 알린다."],
      prompt: "하기 좋은 때(Activity weather): 할 일 고르기, 좋은 때, 시간마다 좋음·그럭저럭·안 좋음과 까닭, 내 기준 고치기, 일정에 넣기. 상태는 default, good-window, no-window, custom-limits, saved, loading, offline, error. 까닭을 붙인다.",
      source: 'mobile/ActivityWeather.tsx',
      Demo: ActivityWeatherDemo,
    },
  ],
} satisfies KitGroup;
