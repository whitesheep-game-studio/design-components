import type { KitGroup } from '../types';
import { Demo as RideRequestDemo } from './RideRequest';
import { Demo as PickupSpotDemo } from './PickupSpot';
import { Demo as DriverArrivalDemo } from './DriverArrival';
import { Demo as TripShareDemo } from './TripShare';
import { Demo as FareBreakdownDemo } from './FareBreakdown';
import { Demo as BikeUnlockDemo } from './BikeUnlock';
import { Demo as BikeReturnDemo } from './BikeReturn';
import { Demo as LastTrainDemo } from './LastTrain';

// 택시·공유 이동: WSDS 1.24.0 명세 예제.
export default {
  platform: 'mobile',
  group: '택시·공유 이동',
  order: 77,
  items: [
    {
      id: "ride-request",
      name: "차 부르기",
      english: "Ride request",
      description: "얼마에 언제 타는지 알고 부른다.",
      behavior: ["값이 정해진 것인지 어림인지 쓴다.", "값이 올랐으면 얼마나 왜인지 부르기 전에 쓴다.", "휠체어, 아기 의자, 짐은 처음부터 고를 수 있다.", "부르는 동안 언제든 그만둘 수 있고 돈이 드는지 쓴다."],
      specs: [{ value: "부르기 전", label: "오른 값과 까닭" }, { value: "처음부터", label: "필요한 것 고르기" }],
      a11y: ["차 종류는 라디오이고 값과 오는 때를 함께 읽는다.", "잡히면 제목을 알린다."],
      prompt: "차 부르기(Ride request): 타는 곳과 가는 곳, 차 종류마다 값·오는 때·사람 수, 값이 오른 까닭, 필요한 것, 부르기. 상태는 default, invalid, surge, no-cars, requesting, matched, canceled, failed, offline. 어림인지 정해진 값인지 쓴다.",
      source: 'mobile/RideRequest.tsx',
      Demo: RideRequestDemo,
    },
    {
      id: "pickup-spot",
      name: "탈 곳 정하기",
      english: "Pickup spot",
      description: "서로 못 찾아 헤매지 않는다.",
      behavior: ["핀만 두지 않고 \"3번 출구 앞 편의점\"처럼 눈에 띄는 것으로 쓴다.", "세울 수 없는 곳은 고를 수 없게 하고 가까운 곳을 권한다.", "길 건너인지 알린다.", "위치를 꺼도 목록과 주소로 고를 수 있다."],
      specs: [{ value: "눈에 띄는 것", label: "자리 이름" }, { value: "목록으로도", label: "지도" }],
      a11y: ["지도와 같은 것을 목록으로 준다.", "걷는 때와 길 건너인지 함께 읽는다."],
      prompt: "탈 곳 정하기(Pickup spot): 가까운 탈 곳 목록, 걷는 때, 찾는 표시, 세울 수 없는 곳, 기사에게 남길 말, 정하기. 상태는 default, selected, no-stopping, far, note-added, location-off, confirmed, loading, offline, error. 눈에 띄는 것으로 쓴다.",
      source: 'mobile/PickupSpot.tsx',
      Demo: PickupSpotDemo,
    },
    {
      id: "driver-arrival",
      name: "오는 차 보기",
      english: "Driver arrival",
      description: "엉뚱한 차에 타지 않는다.",
      behavior: ["차 번호를 가장 크게 쓴다.", "타기 전에 번호를 맞춰 보라고 쓴다.", "늦어지면 얼마나인지 쓴다.", "기다리는 돈이 언제부터인지 먼저 알린다.", "전화번호는 서로 가린다.", "기사가 그만두면 돈이 들지 않는다고 쓰고 다시 부르게 한다."],
      specs: [{ value: "가장 크게", label: "차 번호" }, { value: "두 번만", label: "알림" }],
      a11y: ["차 번호는 한 글자씩 읽힌다.", "1분 남음과 도착만 알리고 초마다 읽지 않는다."],
      prompt: "오는 차 보기(Driver arrival): 오는 때, 차 번호, 차 이름과 색, 기사 이름, 확인 번호, 연락하기, 그만두기. 상태는 on-the-way, arriving, arrived, waiting-fee, delayed, driver-canceled, canceled, offline. 차 번호를 가장 크게 쓴다.",
      source: 'mobile/DriverArrival.tsx',
      Demo: DriverArrivalDemo,
    },
    {
      id: "trip-share",
      name: "타는 중 알리기",
      english: "Trip share",
      description: "늦은 밤에도 마음을 놓는다.",
      behavior: ["누구에게 무엇이 보이는지 보내기 전에 쓴다.", "내리면 저절로 끝난다.", "나누는 동안 늘 보이고 바로 멈출 수 있다.", "길이 달라져도 위험하다고 정하지 않고 묻는다.", "도움 버튼은 화면이 대신 신고했다고 하지 않는다."],
      specs: [{ value: "저절로", label: "내리면 끝" }, { value: "묻기", label: "길이 달라질 때" }],
      a11y: ["나누는 중과 끝남을 알린다.", "도움 버튼은 늘 같은 자리이고 이름이 뚜렷하다."],
      prompt: "타는 중 알리기(Trip share): 받을 사람, 나누는 것, 언제 끝나는지, 나누는 중 표시, 멈추기, 길이 달라짐, 도움 부르기. 상태는 off, choosing, sharing, route-changed, arrived, stopped, help, failed, offline. 언제 끝나는지 쓴다.",
      source: 'mobile/TripShare.tsx',
      Demo: TripShareDemo,
    },
    {
      id: "fare-breakdown",
      name: "탄 값 보기",
      english: "Fare breakdown",
      description: "어림과 다른 까닭을 알고 바로잡는다.",
      behavior: ["어림보다 많으면 왜인지 맨 위에 쓴다.", "할증은 몇 시부터 몇 퍼센트인지 쓴다.", "나눠 낼 때 남는 1원은 누가 내는지 쓴다.", "이상하면 항목을 골라 바로 알린다.", "돌려받을 돈은 정해진 뒤에만 쓴다."],
      specs: [{ value: "맨 위", label: "어림과 다른 까닭" }, { value: "항목으로", label: "이상해요" }],
      a11y: ["항목은 표이고 합계를 마지막에 읽는다.", "나눈 값이 바뀌면 한 번 알린다."],
      prompt: "탄 값 보기(Fare breakdown): 낸 값, 어림과 차이, 기본·거리·시간·할증·통행료, 탄 길, 나눠 내기, 이상해요. 상태는 default, higher-than-estimate, night-rate, splitting, disputed, refunded, sending, failed, offline. 할증의 때와 비율을 쓴다.",
      source: 'mobile/FareBreakdown.tsx',
      Demo: FareBreakdownDemo,
    },
    {
      id: "bike-unlock",
      name: "공유 자전거 빌리기",
      english: "Bike unlock",
      description: "고장 난 것을 빌리지 않는다.",
      behavior: ["열기 전에 값이 언제부터 드는지 쓴다.", "브레이크, 바퀴, 안장을 살피게 하고 고장이면 돈 없이 다른 것을 고르게 한다.", "안 열리면 돈이 들지 않았다고 확인된 뒤에만 쓴다.", "나이와 면허처럼 탈 수 있는 조건을 쓴다.", "안전모를 쓰라고 한다."],
      specs: [{ value: "열기 전", label: "살피기" }, { value: "확인된 뒤", label: "돈 이야기" }],
      a11y: ["번호는 직접 칠 수도 있다.", "열리면 알린다.", "살필 것은 체크 묶음이다."],
      prompt: "공유 자전거 빌리기(Bike unlock): 자전거 번호, 남은 전기, 값 규칙, 타기 전 살핌, 열기, 안 열릴 때, 고장 알리기. 상태는 default, low-battery, checking, unlocking, unlocked, jammed, broken, rider-limit, no-pass, offline. 고장 알리기를 열기 옆에 둔다.",
      source: 'mobile/BikeUnlock.tsx',
      Demo: BikeUnlockDemo,
    },
    {
      id: "bike-return",
      name: "자전거 돌려주기",
      english: "Bike return",
      description: "끝난 줄 알고 돈이 더 드는 일을 막는다.",
      behavior: ["끝났다고 확인되기 전에는 아직 값이 든다고 쓴다.", "둘 수 없는 자리면 가장 가까운 자리와 걷는 때를 쓴다.", "점자블록과 건널목을 막지 말라고 쓴다.", "신호가 끊기면 끝낸 때를 남겨 두고 나중에 맞춘다.", "사진에 사람이 나오지 않게 하라고 쓴다."],
      specs: [{ value: "확인된 뒤", label: "끝났어요" }, { value: "걷는 때", label: "가까운 자리" }],
      a11y: ["끝난 것과 안 끝난 것을 글로 알린다.", "자리 목록은 지도 없이 읽힌다."],
      prompt: "자전거 돌려주기(Bike return): 탄 때와 값, 둘 수 있는 자리, 가득 참, 세운 사진, 끝내기, 끝났는지, 못 끝낼 때. 상태는 riding, near-spot, not-allowed, full, photo-needed, ending, ended, not-locked, failed, offline. 끝났는지 뚜렷이 쓴다.",
      source: 'mobile/BikeReturn.tsx',
      Demo: BikeReturnDemo,
    },
    {
      id: "last-train",
      name: "막차 보기",
      english: "Last train",
      description: "막차를 놓치지 않는다.",
      behavior: ["막차가 떠나는 때보다 여기서 나설 때를 크게 쓴다.", "걷는 때와 갈아타는 때를 더해 셈한다.", "갈아탈 차가 끊기는지 따로 쓴다.", "자정이 지나면 \"내일\"이 아니라 \"오늘 새벽 0시 12분\"으로 쓴다.", "놓치면 밤 버스와 첫차를 바로 보인다."],
      specs: [{ value: "크게", label: "나설 때" }, { value: "바로", label: "놓치면 갈 길" }],
      a11y: ["남은 때는 5분마다만 알린다.", "날과 때를 함께 읽는다."],
      prompt: "막차 보기(Last train): 나설 때, 남은 때, 걷는 때, 갈아타기, 마지막에서 둘째, 놓치면 갈 길, 알림. 상태는 plenty, leave-soon, leave-now, missed, no-service, transfer-risk, alarm-set, old-data, loading, offline, error. 나설 때를 쓴다.",
      source: 'mobile/LastTrain.tsx',
      Demo: LastTrainDemo,
    },
  ],
} satisfies KitGroup;
