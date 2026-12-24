import type { KitGroup } from '../types';
import { Demo as ChargerFinderDemo } from './ChargerFinder';
import { Demo as ChargeSessionDemo } from './ChargeSession';
import { Demo as ParkingMapDemo } from './ParkingMap';
import { Demo as ParkingPayDemo } from './ParkingPay';
import { Demo as CarStatusDemo } from './CarStatus';
import { Demo as ChargePlanDemo } from './ChargePlan';
import { Demo as CarCareDemo } from './CarCare';
import { Demo as RoadsideHelpDemo } from './RoadsideHelp';

// 자동차·충전·주차 예제. 디자인 시스템(WSDS)에는 아직 이 묶음의 명세가 없다.
export default {
  platform: 'mobile',
  group: '자동차·충전·주차',
  order: 51,
  items: [
    {
      id: "charger-finder",
      name: "충전소 찾기",
      english: "Charger finder",
      description: "내 차에 맞고 지금 비어 있는 충전소를 찾는다.",
      behavior: ["처음부터 내 차에 맞는 플러그만 보인다.", "빈자리 수에는 언제 확인한 것인지 붙인다.", "고장 난 곳은 지우지 않고 맨 뒤에 고장이라고 쓴다.", "꽉 찬 곳은 언제쯤 비는지 쓰고 비면 알려 준다. 자리를 맡아 둔다고 하지 않는다."],
      specs: [{ value: "내 차", label: "처음 거르기" }, { value: "확인한 때", label: "빈자리와 함께" }],
      a11y: ["충전소마다 제목이 있다.", "거르면 몇 곳인지 알린다.", "버튼 이름에 충전소 이름을 넣는다."],
      prompt: "충전소 찾기(Charger finder): 내 차 플러그와 남은 거리, 내 차에 맞는 것만, 지금 빈 곳만, 늘어놓기, 충전소 이름과 거리, 플러그와 빠르기, 빈자리와 확인한 때, 1kWh 값, 길 안내, 비면 알림. 상태는 default, free-only, full, broken, no-match, loading, empty, offline, error. 빈자리에는 확인한 때를 쓴다.",
      source: 'mobile/ChargerFinder.tsx',
      Demo: ChargerFinderDemo,
    },
    {
      id: "charge-session",
      name: "충전하는 동안",
      english: "Charging session",
      description: "언제 끝나는지와 지금까지 얼마인지 보며 충전한다.",
      behavior: ["남은 시간을 제목으로 가장 크게 쓴다.", "어디까지 채울지 고를 때 걸리는 시간을 함께 쓰고, 80%부터 느려지는 까닭을 쓴다.", "멈추기 전에 지금까지 낼 돈을 쓰고 묻는다.", "다 채우면 언제까지 차를 옮겨야 하고 늦으면 얼마인지 쓴다.", "충전기가 스스로 멈추면 채운 만큼만 낸다고 쓴다."],
      specs: [{ value: "80%", label: "느려지는 때" }, { value: "10분", label: "다 채운 뒤 옮길 때까지" }],
      a11y: ["배터리는 progressbar이고 목표와 함께 읽는다.", "퍼센트가 바뀔 때마다 읽지 않는다.", "끝나면 알린다."],
      prompt: "충전하는 동안(Charging session): 충전선 꽂기, 남은 시간, 배터리와 목표, 채운 양과 돈, 빠르기, 목표 바꾸기, 멈추기 확인, 차 옮기기 안내, 낼 돈. 상태는 plug-in, charging, slowing, stopped-by-charger, confirming-stop, full, finished, offline, failed. 남은 시간을 가장 크게 쓴다.",
      source: 'mobile/ChargeSession.tsx',
      Demo: ChargeSessionDemo,
    },
    {
      id: "parking-map",
      name: "주차 자리",
      english: "Parking map",
      description: "빈자리가 있는 층을 고르고, 세운 자리를 나중에 찾는다.",
      behavior: ["층 버튼에 빈자리 수를 쓰고 빈자리가 있는 층을 먼저 연다.", "장애인 자리는 빈자리 수에 넣지 않고 표지가 있어야 한다고 쓴다.", "자리를 맡아 두지 않는다고 쓴다.", "세운 자리를 저장하면 인터넷이 끊겨도 볼 수 있다."],
      specs: [{ value: "64", label: "자리 칸 높이" }, { value: "층마다", label: "빈자리 수" }],
      a11y: ["자리는 라디오이고 \"가-3, 충전 자리, 비었음\"이라고 읽는다.", "차 있음은 그림과 바탕으로 함께 구분한다.", "저장하면 내 차 자리 제목으로 초점을 옮긴다."],
      prompt: "주차 자리(Parking map): 층 고르기와 빈자리 수, 자리 그림(차 있음, 충전, 장애인, 넓음), 고른 자리 설명, 여기에 세웠어요, 내 차로 가기, 자리 지우기. 상태는 default, selected, floor-full, saved, loading, offline, error. 빈자리가 있는 층을 먼저 연다.",
      source: 'mobile/ParkingMap.tsx',
      Demo: ParkingMapDemo,
    },
    {
      id: "parking-pay",
      name: "주차 요금",
      english: "Parking payment",
      description: "요금이 어떻게 나왔는지 보고 내고, 언제까지 나갈지 안다.",
      behavior: ["무료 시간, 그 뒤 요금, 할인을 한 줄씩 나누어 쓴다.", "다음 요금이 붙을 때까지 몇 분 남았는지 쓴다.", "할인마다 얼마나 줄어드는지 쓴다.", "내고 나면 언제까지 나가야 하는지 가장 크게 쓴다.", "못 냈으면 돈이 나가지 않았다고 쓰고 다른 길을 보인다."],
      specs: [{ value: "20분", label: "낸 뒤 나갈 시간" }, { value: "한 줄씩", label: "요금 셈" }],
      a11y: ["요금은 이름과 값의 목록이다.", "낸 뒤 나갈 때를 적은 제목으로 초점을 옮긴다.", "버튼에 낼 돈을 쓴다."],
      prompt: "주차 요금(Parking payment): 차 번호(가운데 가림), 세운 시간, 무료 시간, 요금 셈, 다음 요금까지 남은 시간, 하루 최대, 할인 고르기, 내기, 나갈 때까지 시간, 영수증. 상태는 default, discounted, free, day-max, paying, paid, loading, failed, offline. 낸 뒤 언제까지 나가야 하는지 가장 크게 쓴다.",
      source: 'mobile/ParkingPay.tsx',
      Demo: ParkingPayDemo,
    },
    {
      id: "car-status",
      name: "내 차 상태",
      english: "Car status",
      description: "문이 잠겼는지, 얼마나 더 갈 수 있는지, 손볼 것이 있는지 본다.",
      behavior: ["손볼 것을 모아 몇 가지인지 쓰고 바로 할 수 있는 버튼을 붙인다.", "언제 받은 값인지 늘 쓴다.", "차가 답할 때까지 \"잠그는 중\"이라고 쓴다.", "타이어는 모자란 만큼을 쓴다.", "지하라서 끊기면 차 열쇠로 할 수 있는 일을 알린다."],
      specs: [{ value: "32psi", label: "알리는 타이어 바람" }, { value: "받은 때", label: "값마다" }],
      a11y: ["손볼 것은 제목이 있는 목록이다.", "타이어는 자리 이름과 값, 판단을 함께 읽는다.", "보내는 중과 끝난 것을 알린다."],
      prompt: "내 차 상태(Car status): 받은 때와 자리, 더 갈 수 있는 거리, 배터리, 손볼 것(문, 창문, 타이어), 문 잠그기와 열기, 창문 닫기, 타이어 바람 네 자리. 상태는 all-good, needs-care, sending, locked, unlocked, low-tire, loading, offline, error. 손볼 것을 모아 먼저 보인다.",
      source: 'mobile/CarStatus.tsx',
      Demo: CarStatusDemo,
    },
    {
      id: "charge-plan",
      name: "충전 넣은 길",
      english: "Trip charge plan",
      description: "먼 길에 어디서 얼마나 충전할지 떠나기 전에 정한다.",
      behavior: ["자리마다 닿을 때 남는 배터리를 쓴다.", "정해 둔 만큼보다 적게 남으면 떠나기 전에 어디인지 알린다.", "닿을 수 없으면 그 앞에 충전을 넣으라고 쓴다.", "추운 날처럼 덜 가는 때를 넣어 다시 셈한다."],
      specs: [{ value: "닿을 때", label: "자리마다 남는 배터리" }, { value: "15%", label: "처음 정한 남길 양" }],
      a11y: ["길은 순서 있는 목록이다.", "모자란 자리는 색과 글로 함께 알린다.", "충전할 곳은 체크박스이고 넣고 뺀 것을 알린다."],
      prompt: "충전 넣은 길(Trip charge plan): 떠나는 곳과 가는 곳, 거리와 걸리는 시간, 충전할 곳 넣고 빼기, 닿을 때 배터리, 충전 시간, 언제나 남길 양, 추운 날. 상태는 comfortable, tight, unreachable, cold, loading, offline, error. 닿을 때 남는 배터리를 자리마다 쓴다.",
      source: 'mobile/ChargePlan.tsx',
      Demo: ChargePlanDemo,
    },
    {
      id: "car-care",
      name: "차 돌보기",
      english: "Car care",
      description: "무엇을 언제 손봐야 하는지 급한 것부터 본다.",
      behavior: ["거리와 달 가운데 먼저 오는 것을 쓴다.", "왜 하는지 한 줄로 쓰고 겁주지 않는다.", "했다고 적으면 다음 때를 바로 알린다.", "잘못 적으면 되돌릴 수 있다."],
      specs: [{ value: "먼저 오는 것", label: "거리나 달" }, { value: "급한 순", label: "늘어놓기" }],
      a11y: ["돌볼 것마다 제목이 있다.", "지난 것은 색과 그림, \"1달 지났어요\"로 알린다.", "버튼 이름에 무엇인지 넣는다."],
      prompt: "차 돌보기(Car care): 달린 거리, 돌볼 것 이름과 까닭, 다음 때(거리나 달 가운데 먼저), 지난번, 했어요, 할 곳 찾기, 되돌리기. 상태는 fine, soon, overdue, just-done, loading, empty, error. 거리와 달 가운데 먼저 오는 것을 쓴다.",
      source: 'mobile/CarCare.tsx',
      Demo: CarCareDemo,
    },
    {
      id: "roadside-help",
      name: "길에서 멈췄을 때",
      english: "Roadside help",
      description: "차가 멈췄을 때 먼저 안전해지고 도움을 부른다.",
      behavior: ["부르기보다 안전한 곳으로 가는 일을 먼저 보인다.", "지금 자리를 전화로 읽을 수 있는 말로 쓰고 모든 단계에 둔다.", "전화로 부르는 길을 늘 함께 둔다.", "누가 무엇을 타고 언제 오는지, 돈이 드는지 쓴다."],
      specs: [{ value: "안전 먼저", label: "첫 단계" }, { value: "늘", label: "지금 자리와 전화" }],
      a11y: ["단계가 바뀌면 제목으로 초점을 옮긴다.", "못 한 것이 있어도 다음으로 갈 수 있다.", "사고를 고르면 먼저 할 일을 바로 알린다."],
      prompt: "길에서 멈췄을 때(Roadside help): 안전 확인(비상등, 난간 밖, 함께 탄 사람), 읽을 수 있는 지금 자리, 전화, 무슨 일인지, 도와줄 차 부르기, 오는 사람과 시간, 돈, 거두기. 상태는 safety, choosing, accident, called, arriving, confirming-cancel, offline, failed. 부르기 전에 안전한 곳으로 가게 한다.",
      source: 'mobile/RoadsideHelp.tsx',
      Demo: RoadsideHelpDemo,
    },
  ],
} satisfies KitGroup;
