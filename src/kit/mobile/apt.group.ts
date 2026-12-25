import type { KitGroup } from '../types';
import { Demo as MaintenanceBillDemo } from './MaintenanceBill';
import { Demo as VisitorParkingDemo } from './VisitorParking';
import { Demo as ParcelRoomDemo } from './ParcelRoom';
import { Demo as NoiseNoteDemo } from './NoiseNote';
import { Demo as ResidentVoteDemo } from './ResidentVote';
import { Demo as HouseholdCheckDemo } from './HouseholdCheck';
import { Demo as WasteGuideDemo } from './WasteGuide';
import { Demo as MeterReadingDemo } from './MeterReading';

// 아파트 생활: WSDS 1.24.0 명세 예제.
export default {
  platform: 'mobile',
  group: '아파트 생활',
  order: 76,
  items: [
    {
      id: "maintenance-bill",
      name: "관리비 보기",
      english: "Maintenance bill",
      description: "항목과 지난달 차이를 보고 물을 것을 안다.",
      behavior: ["합계 다음에 지난달과 얼마나 다른지 쓴다.", "가장 많이 바뀐 항목을 먼저 보인다.", "우리 집이 쓴 만큼 내는 것과 함께 나눠 내는 것을 가른다.", "장기수선충당금은 집주인 몫일 수 있으니 계약서를 보라고 쓴다.", "이웃과 견줘 줄 세우지 않는다."],
      specs: [{ value: "먼저", label: "많이 바뀐 항목" }, { value: "둘로", label: "쓴 만큼과 나눠 내는 것" }],
      a11y: ["항목은 표이고 차이는 \"3,200원 늘었어요\"처럼 말로 읽는다.", "내고 나면 결과를 알린다."],
      prompt: "관리비 보기(Maintenance bill): 합계와 내는 날, 지난달과 차이, 많이 오른 항목, 항목 목록, 집주인 몫일 수 있는 것, 묻기와 내기. 상태는 default, went-up, unpaid, overdue, paid, paying, failed, disputed, loading, offline, error. 많이 바뀐 항목을 먼저 쓴다.",
      source: 'mobile/MaintenanceBill.tsx',
      Demo: MaintenanceBillDemo,
    },
    {
      id: "visitor-parking",
      name: "손님 차 등록",
      english: "Visitor parking",
      description: "문 앞에서 기다리거나 딱지를 떼지 않는다.",
      behavior: ["차 번호는 띄어쓰기가 있어도 받는다.", "등록하기 전에 이번 달에 몇 시간이 남는지 쓴다.", "시간이 넘으면 어떻게 되는지 쓰고 늘릴 수 있게 한다.", "나간 뒤 차 번호를 언제 지우는지 쓴다."],
      specs: [{ value: "등록하기 전", label: "남는 시간" }, { value: "나간 뒤", label: "번호 지우기" }],
      a11y: ["차 번호는 한 글자씩 읽힌다.", "틀린 칸으로 초점을 옮긴다.", "버튼 이름에 차 번호를 넣는다."],
      prompt: "손님 차 등록(Visitor parking): 차 번호, 오는 때와 머무는 때, 이번 달 남은 시간, 등록한 차, 늘리기, 지우기. 상태는 default, invalid, registered, parked, overstay, limit-reached, full, sending, failed, offline. 남는 시간을 미리 쓴다.",
      source: 'mobile/VisitorParking.tsx',
      Demo: VisitorParkingDemo,
    },
    {
      id: "parcel-room",
      name: "맡긴 택배",
      english: "Parcel room",
      description: "남의 것과 헷갈리지 않고 제때 찾는다.",
      behavior: ["있는 자리를 가장 크게 쓴다.", "차게 둘 것은 먼저 보인다.", "여는 번호는 눌러야 보이고 잠시 뒤 가린다.", "찾았어요는 되돌릴 수 있다.", "자리에 없으면 누구에게 말할지 쓴다.", "알림에는 무엇을 샀는지 쓰지 않는다."],
      specs: [{ value: "눌러야", label: "여는 번호" }, { value: "먼저", label: "차게 둘 것" }],
      a11y: ["번호는 한 글자씩 읽힌다.", "가려지면 그렇게 알린다.", "버튼 이름에 온 곳을 넣는다."],
      prompt: "맡긴 택배(Parcel room): 택배마다 온 곳·있는 자리·온 때, 여는 번호 보기, 찾았어요, 대신 찾을 사람, 오래된 것. 상태는 default, code-shown, keep-cold, waiting-long, picked-up, not-found, delegated, empty, offline, error. 있는 자리를 먼저 쓴다.",
      source: 'mobile/ParcelRoom.tsx',
      Demo: ParcelRoomDemo,
    },
    {
      id: "noise-note",
      name: "층간소음 알리기",
      english: "Noise note",
      description: "직접 찾아가 다투지 않고 푼다.",
      behavior: ["들은 것만 적고 누구 집이라고 정하지 않는다.", "윗집이 아닐 수도 있다고 쓴다.", "관리실을 거쳐 알리고 몇 호가 보냈는지 처음에는 밝히지 않는다.", "휴대폰으로 잰 소리는 정식 측정이 아니라고 쓴다.", "되풀이되면 상담하는 곳을 알린다."],
      specs: [{ value: "관리실", label: "알리는 길" }, { value: "정하지 않음", label: "누구 집인지" }],
      a11y: ["소리 고르기는 묶음과 이름이 있다.", "보낸 뒤 상태 제목으로 초점을 옮긴다.", "전화 버튼 이름에 어디인지 넣는다."],
      prompt: "층간소음 알리기(Noise note): 언제·어떤 소리·얼마나, 적은 기록, 관리실에 부탁하는 글, 미리 보기, 다음에 갈 곳. 상태는 default, invalid, noted, previewing, sending, sent, answered, repeated, failed, offline. 들은 것과 때를 적게 한다.",
      source: 'mobile/NoiseNote.tsx',
      Demo: NoiseNoteDemo,
    },
    {
      id: "resident-vote",
      name: "주민 투표",
      english: "Resident vote",
      description: "무엇이 바뀌는지 알고 고른다.",
      behavior: ["찬성하면 무엇이 바뀌고 우리 집이 얼마를 내는지 먼저 쓴다.", "끝나기 전에는 어느 쪽이 많은지 보이지 않고 몇 집이 냈는지만 쓴다.", "집마다 한 표이고 누가 냈는지 쓴다.", "낸 뒤에 바꿀 수 있는지 미리 쓴다."],
      specs: [{ value: "집마다", label: "한 표" }, { value: "낸 비율만", label: "끝나기 전" }],
      a11y: ["고르기는 라디오 묶음이다.", "낸 뒤 결과 글로 초점을 옮긴다.", "비율은 숫자와 말로 쓴다."],
      prompt: "주민 투표(Resident vote): 안건과 바뀌는 것, 드는 돈, 누가 낼 수 있는지, 고르기, 낸 비율과 정해지는 기준, 끝나는 때, 결과. 상태는 open, chosen, sending, voted, already-voted, not-eligible, closing-soon, closed, failed, offline. 드는 돈을 함께 쓴다.",
      source: 'mobile/ResidentVote.tsx',
      Demo: ResidentVoteDemo,
    },
    {
      id: "household-check",
      name: "집 방문 점검",
      english: "Household check",
      description: "집에 없어서 놓치는 일을 줄인다.",
      behavior: ["누가 오고 무엇을 하는지, 얼마나 걸리는지 먼저 쓴다.", "꼭 받아야 하는 것과 안 받아도 되는 것을 가른다.", "집에 없으면 다시 고를 수 있다.", "오는 사람을 확인하는 법을 쓴다.", "고칠 것이 나오면 누가 고치는지 쓴다."],
      specs: [{ value: "먼저", label: "누가 오는지" }, { value: "다시 고름", label: "집에 없을 때" }],
      a11y: ["때마다 요일과 시각을 읽는다.", "찬 때는 까닭을 읽는다.", "정해지면 제목을 알린다."],
      prompt: "집 방문 점검(Household check): 무엇을 왜, 누가 오는지, 걸리는 때, 되는 때 고르기, 미리 할 일, 못 받을 때, 결과. 상태는 not-booked, booked, invalid, on-the-way, missed, done, needs-fix, declined, sending, failed, offline. 걸리는 때를 쓴다.",
      source: 'mobile/HouseholdCheck.tsx',
      Demo: HouseholdCheckDemo,
    },
    {
      id: "waste-guide",
      name: "버리는 법",
      english: "Waste guide",
      description: "헷갈리는 것을 바르게 버린다.",
      behavior: ["물건 이름을 쓰면 바로 답을 보인다.", "이름이 여럿이면 어느 것인지 묻는다.", "동네마다 다르다고 쓰고 어느 동네 것인지 보인다.", "모르면 지어내지 않고 물을 곳을 쓴다.", "안 되는 까닭을 함께 쓴다."],
      specs: [{ value: "이름으로", label: "찾는 길" }, { value: "동네마다", label: "다른 규칙" }],
      a11y: ["찾은 수를 알린다.", "차례는 순서 있는 목록이다.", "되고 안 됨은 색, 그림, 글로 쓴다."],
      prompt: "버리는 법(Waste guide): 물건 찾기, 버리는 곳, 하는 차례, 안 되는 것, 오늘 버리는 것, 큰 물건 신청. 상태는 default, found, not-found, several, today, not-today, bulky, saved, loading, offline. 안 되는 까닭을 쓴다.",
      source: 'mobile/WasteGuide.tsx',
      Demo: WasteGuideDemo,
    },
    {
      id: "meter-reading",
      name: "검침 적기",
      english: "Meter reading",
      description: "사람이 오지 않아도 바르게 낸다.",
      behavior: ["어느 숫자까지 읽는지 그림으로 보인다.", "지난번 숫자를 옆에 둔다.", "지난번보다 작으면 막고 까닭을 쓴다.", "갑자기 많으면 막지 않고 맞는지 묻고 물이 새는지 볼 길을 쓴다.", "보낸 뒤에도 마감까지 고칠 수 있다."],
      specs: [{ value: "막음", label: "지난번보다 작은 수" }, { value: "물어봄", label: "갑자기 많은 수" }],
      a11y: ["숫자 칸은 하나이고 읽는 법을 설명으로 잇는다.", "쓴 양이 바뀌면 한 번만 알린다."],
      prompt: "검침 적기(Meter reading): 계량기 자리와 읽는 법, 숫자 칸, 지난번 숫자와 쓴 양, 이상한 값 묻기, 사진, 보내기. 상태는 default, invalid, lower-than-last, unusual, photo-added, sending, sent, late, failed, offline. 지난번 숫자를 함께 보인다.",
      source: 'mobile/MeterReading.tsx',
      Demo: MeterReadingDemo,
    },
  ],
} satisfies KitGroup;
