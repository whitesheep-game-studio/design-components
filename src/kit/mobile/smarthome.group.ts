import type { KitGroup } from '../types';
import { Demo as DeviceControlDemo } from './DeviceControl';
import { Demo as ThermostatDemo } from './Thermostat';
import { Demo as HomeRoutineDemo } from './HomeRoutine';
import { Demo as EnergyUsageDemo } from './EnergyUsage';
import { Demo as EnergyFlowDemo } from './EnergyFlow';
import { Demo as HomeAlertDemo } from './HomeAlert';
import { Demo as DoorAccessDemo } from './DoorAccess';
import { Demo as DeviceSetupDemo } from './DeviceSetup';

// 스마트홈·에너지 예제. 디자인 시스템(WSDS)에는 아직 이 묶음의 명세가 없다.
export default {
  platform: 'mobile',
  group: '스마트홈·에너지',
  order: 50,
  items: [
    {
      id: "device-control",
      name: "기기 켜고 끄기",
      english: "Device control",
      description: "집 안 기기를 켜고 끄고, 정말 켜졌는지 안다.",
      behavior: ["기기가 답할 때까지는 \"켜는 중\"이라고 쓰고 켜졌다고 하지 않는다.", "답이 없으면 원래대로 두고 지금 켜져 있는지 꺼져 있는지 쓴다.", "연결이 끊긴 기기는 언제부터 끊겼는지 쓰고 누를 수 없게 둔다.", "모두 끄기는 냉장고처럼 꺼지면 안 되는 것을 빼고, 뺀 까닭을 알린다.", "모두 끈 뒤에는 한 번에 되돌릴 수 있다."],
      specs: [{ value: "답한 뒤", label: "켜졌다고 쓰는 때" }, { value: "72", label: "칸 높이" }],
      a11y: ["기기는 스위치이고 이름과 상태를 함께 읽는다.", "켜는 중은 aria-busy로 알린다.", "켜짐은 색과 글, 그림 채움으로 함께 구분한다."],
      prompt: "기기 켜고 끄기(Device control): 방 고르기, 기기 이름과 상태, 켜는 중, 답 없음과 다시 해 보기, 끊긴 때, 모두 끄기와 빼는 기기, 되돌리기. 상태는 default, pending, no-answer, lost, all-off, loading, empty, offline, error. 기기가 답하기 전에는 켜졌다고 쓰지 않는다.",
      source: 'mobile/DeviceControl.tsx',
      Demo: DeviceControlDemo,
    },
    {
      id: "thermostat",
      name: "온도 맞추기",
      english: "Thermostat",
      description: "지금 온도와 바라는 온도를 보고 언제 닿을지 안다.",
      behavior: ["지금 온도는 작게, 바라는 온도는 크게 써서 헷갈리지 않게 한다.", "바라는 온도에 닿을 때까지 걸리는 시간을 어림해 쓴다.", "바꾼 온도를 언제까지 둘지 고르게 하고, 그 뒤 돌아갈 온도를 쓴다.", "창문이 열려 난방을 멈추면 까닭을 쓴다.", "연결이 끊겨도 조절기는 마지막에 정한 대로 움직인다고 알린다."],
      specs: [{ value: "0.5도", label: "한 번에 바뀌는 폭" }, { value: "56", label: "더하기·빼기 버튼" }],
      a11y: ["막대와 버튼으로 모두 바꿀 수 있다.", "막대는 \"22도\"라고 읽는다.", "걸리는 시간이 바뀌면 조용히 알린다."],
      prompt: "온도 맞추기(Thermostat): 지금 온도와 습도, 바라는 온도, 0.5도씩 더하기와 빼기, 막대, 닿는 데 걸리는 시간, 언제까지 둘지, 난방 끄기, 창문 열림. 상태는 heating, idle, off, window-open, held, loading, offline, failed. 지금 온도와 바라는 온도를 다른 크기로 쓴다.",
      source: 'mobile/Thermostat.tsx',
      Demo: ThermostatDemo,
    },
    {
      id: "home-routine",
      name: "자동으로 하기",
      english: "Home routine",
      description: "되풀이하는 일을 언제 어떻게 할지 정해 맡긴다.",
      behavior: ["고른 것을 \"해가 지면, 집에 사람이 있을 때만 거실 등을 켜요\"처럼 한 문장으로 다시 읽어 준다.", "같은 때에 서로 어긋나는 것이 있으면 저장하기 전에 이름을 들어 알린다.", "마지막으로 한 때를 쓰고, 안 했으면 까닭을 쓴다.", "저장한 것은 때를 기다리지 않고 지금 한 번 해 볼 수 있다."],
      specs: [{ value: "한 문장", label: "고른 것을 다시 읽기" }, { value: "저장 전", label: "어긋남 알리기" }],
      a11y: ["언제, 이럴 때만, 할 일은 이름이 있는 고르기 칸이다.", "만들기를 열면 제목으로, 닫으면 버튼으로 초점을 옮긴다.", "어긋남은 바로 알린다."],
      prompt: "자동으로 하기(Home routine): 정한 것 목록과 켜고 끄기, 마지막으로 한 때나 안 한 까닭, 한 번 해 보기, 새로 만들기(언제, 이럴 때만, 할 일), 한 문장 미리 보기, 어긋남 알림. 상태는 default, paused, skipped, editing, clash, duplicate, loading, empty, error. 저장하기 전에 한 문장으로 읽어 준다.",
      source: 'mobile/HomeRoutine.tsx',
      Demo: HomeRoutineDemo,
    },
    {
      id: "energy-usage",
      name: "전기 사용량",
      english: "Energy usage",
      description: "이번 달 전기 요금이 얼마쯤 나올지와 어디에 썼는지 안다.",
      behavior: ["이번 달 요금은 하나로 못 박지 않고 폭으로 쓰며 어림한 값이라고 밝힌다.", "아직 끝나지 않은 날은 지난주 하루와 견주지 않는다.", "막대는 이번 주, 가로줄은 지난주 같은 요일이다.", "직접 잰 값과 어림한 값을 나누어 표시한다."],
      specs: [{ value: "폭으로", label: "이번 달 요금" }, { value: "같은 요일", label: "견주는 때" }],
      a11y: ["막대마다 \"토요일 10.4kWh, 지난주 9.2kWh\"라고 읽는 버튼이다.", "표로도 볼 수 있다.", "끝나지 않은 날은 빗금과 글로 구분한다."],
      prompt: "전기 사용량(Energy usage): 이번 달 요금 어림(폭), 지금까지 쓴 양, 지난달, 날마다 막대와 지난주 같은 요일, 고른 날 설명, 기기별 양(잰 값·어림한 값), 표로 보기. 상태는 default, day-selected, partial-day, table, loading, empty, error. 끝나지 않은 날은 견주지 않는다.",
      source: 'mobile/EnergyUsage.tsx',
      Demo: EnergyUsageDemo,
    },
    {
      id: "energy-flow",
      name: "집 전기 흐름",
      english: "Energy flow",
      description: "햇빛, 배터리, 전기 회사 사이에서 전기가 어디로 가는지 본다.",
      behavior: ["흐름은 \"햇빛에서 배터리로 0.9kW\"처럼 줄마다 쓰고 굵기로도 보인다.", "들어온 양과 쓴 양의 합이 맞아야 한다.", "정전이면 지금처럼 쓸 때 몇 시간 가는지 먼저 쓴다.", "정전 때 쓸 만큼은 몇 시간인지와 함께 정하게 한다."],
      specs: [{ value: "굵기와 숫자", label: "흐르는 양" }, { value: "시간으로", label: "남은 배터리" }],
      a11y: ["흐름은 목록이고 줄마다 어디서 어디로 얼마인지 읽는다.", "배터리는 meter이다.", "정전은 바로 알린다."],
      prompt: "집 전기 흐름(Energy flow): 햇빛, 배터리, 전기 회사, 집 사이의 흐름과 kW, 배터리 남은 양, 정전 때 쓸 만큼 남기기, 정전 안내. 상태는 selling, charging, discharging, buying, outage, loading, offline, error. 정전이면 몇 시간 쓸 수 있는지 먼저 쓴다.",
      source: 'mobile/EnergyFlow.tsx',
      Demo: EnergyFlowDemo,
    },
    {
      id: "home-alert",
      name: "집 위험 알림",
      english: "Home safety alert",
      description: "연기나 물이 감지되면 지금 할 일을 바로 안다.",
      behavior: ["무엇이 일어났는지 아래에 지금 할 일 하나를 가장 크게 쓴다.", "연기가 있는 동안에는 소리를 끌 수 없게 한다.", "소리를 꺼도 알림은 화면에 남는다.", "괜찮다고 적기 전에 직접 봤는지 묻는다.", "연결이 끊겨도 감지기는 소리로 알린다고 쓴다."],
      specs: [{ value: "하나만", label: "가장 크게 쓰는 할 일" }, { value: "남음", label: "소리를 끈 뒤 알림" }],
      a11y: ["위험과 첫 할 일은 바로 읽는다.", "나머지 할 일은 순서 있는 목록이다.", "위험은 색과 그림, \"지금 위험해요\"로 함께 알린다."],
      prompt: "집 위험 알림(Home safety alert): 무엇과 어디, 지금 할 일(하나는 크게), 급한 전화, 가족에게 전화, 수도 밸브 잠그기, 소리 끄기, 이제 괜찮아요 확인. 상태는 smoke, water, muted, valve-closing, valve-closed, confirming, cleared, empty, offline. 지금 할 일 하나를 가장 크게 쓴다.",
      source: 'mobile/HomeAlert.tsx',
      Demo: HomeAlertDemo,
    },
    {
      id: "door-access",
      name: "문과 손님 열쇠",
      english: "Door access",
      description: "문이 잠겼는지 보고, 손님에게 정한 때만 쓰는 열쇠를 준다.",
      behavior: ["문을 여는 일은 한 번 더 묻고, 잠그는 일은 바로 한다.", "열면 몇 초 뒤에 저절로 잠기는지 쓴다.", "연결이 끊기면 잠겼다고 하지 않고 알 수 없다고 쓴다.", "손님 열쇠마다 언제 쓸 수 있는지와 마지막으로 쓴 때를 쓴다.", "열쇠를 없애면 바로 되돌릴 수 있다."],
      specs: [{ value: "10초", label: "저절로 잠기는 때" }, { value: "한 번 더", label: "여는 것만 묻기" }],
      a11y: ["물을 때 초점을 \"네, 문 열기\"로 옮긴다.", "남은 초는 읽지 않고 열림과 잠김만 알린다.", "없애기 버튼 이름에 누구의 열쇠인지 넣는다."],
      prompt: "문과 손님 열쇠(Door access): 잠김 상태, 문 열기 확인, 저절로 잠기는 때, 덜 닫힘, 손님 열쇠 목록(이름, 쓸 수 있는 때, 마지막으로 쓴 때), 없애기와 되돌리기, 새 열쇠. 상태는 locked, confirming, opening, open, jammed, unknown, key-added, key-removed, loading, offline, failed. 모르면 잠겼다고 쓰지 않는다.",
      source: 'mobile/DoorAccess.tsx',
      Demo: DoorAccessDemo,
    },
    {
      id: "device-setup",
      name: "기기 연결하기",
      english: "Device setup",
      description: "새 기기를 차례대로 집에 연결한다.",
      behavior: ["한 화면에서 한 가지만 시키고 몇 단계 가운데 몇 번째인지 쓴다.", "못 찾으면 해 볼 일을 쉬운 것부터 차례로 쓴다.", "같은 기기가 여럿이면 상자 번호의 끝자리로 구분하게 한다.", "와이파이에 못 이어도 지금까지 고른 것을 남긴다.", "방을 고르면 이름을 미리 채우고 고칠 수 있게 한다."],
      specs: [{ value: "한 가지씩", label: "한 화면에서 할 일" }, { value: "4", label: "단계 수" }],
      a11y: ["단계가 바뀌면 제목으로 초점을 옮긴다.", "찾는 중은 progressbar로 알린다.", "깜빡이는 그림은 움직임 줄이기에서 멈춘다."],
      prompt: "기기 연결하기(Device setup): 전원 켜기, 기기 찾기, 못 찾았을 때 할 일, 찾은 기기 고르기(번호 끝자리), 와이파이 잇기, 방과 이름, 마침. 상태는 power, searching, not-found, found, joining, naming, done, offline, failed. 못 찾으면 해 볼 일을 차례로 쓴다.",
      source: 'mobile/DeviceSetup.tsx',
      Demo: DeviceSetupDemo,
    },
  ],
} satisfies KitGroup;
