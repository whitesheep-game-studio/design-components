import type { KitGroup } from '../types';
import { Demo as ListingCardDemo } from './ListingCard';
import { Demo as FloorPlanDemo } from './FloorPlan';
import { Demo as LoanCalculatorDemo } from './LoanCalculator';
import { Demo as MovingCostDemo } from './MovingCost';
import { Demo as ViewingBookingDemo } from './ViewingBooking';
import { Demo as AreaInfoDemo } from './AreaInfo';
import { Demo as LeaseStepsDemo } from './LeaseSteps';
import { Demo as HomeChecklistDemo } from './HomeChecklist';

// WSDS 1.12.0 명세 예제.
export default {
  platform: 'mobile',
  group: '부동산',
  order: 44,
  items: [
    {
      id: "listing-card",
      name: "집 카드",
      english: "Listing card",
      description: "다달이 드는 돈까지 보고 가 볼 집을 고른다.",
      behavior: ["월세는 보증금·월세·관리비를 나눠 쓰고 \"다달이 63만원\"처럼 더한 값도 쓴다.", "넓이는 전용 넓이를 ㎡로 쓰고 평은 도움말로 둔다.", "관리비에 무엇이 들었는지 쓴다.", "계약이 끝난 집은 바로 표시하고 문의 버튼을 뺀다.", "언제 확인한 집인지 쓴다."],
      specs: [{ value: "다달이", label: "관리비까지" }, { value: "끝난 집", label: "바로 표시" }],
      a11y: ["첫 줄은 \"월세, 보증금 1,000만원, 다달이 55만원\"으로 읽는다.", "㎡는 \"제곱미터\"로 읽는다.", "저장과 견주기 버튼 이름에 집을 넣는다."],
      prompt: "집 카드(Listing card): 사진, 거래 종류와 값, 관리비와 든 것, 전용 넓이, 층과 방향, 들어갈 수 있는 날, 올린 때와 확인한 때, 중개사무소, 저장, 견주기. 상태는 default, saved, compared, price-changed, contract-done, unverified, loading. 관리비까지 더한 다달이 드는 돈을 쓴다.",
      source: 'mobile/ListingCard.tsx',
      Demo: ListingCardDemo,
    },
    {
      id: "floor-plan",
      name: "집 평면도",
      english: "Floor plan",
      description: "방의 자리와 크기를 알고 가구가 들어가는지 짐작한다.",
      behavior: ["방을 누르면 이름·가로·세로·넓이가 나온다.", "그림과 목록은 같은 방을 함께 고른다.", "가구를 대 보면 남는 길이나 모자라는 길이를 쓴다.", "잰 값이 아니면 어림이라고 쓴다.", "방향은 그림 안의 화살표와 \"남쪽\"이라는 글로 함께 쓴다."],
      specs: [{ value: "그림=목록", label: "같은 방 고름" }, { value: "남는 길이", label: "가구 대 볼 때" }],
      a11y: ["그림은 목록으로 모두 읽을 수 있다.", "방은 \"안방, 가로 3.6미터, 세로 3.2미터\"로 읽는다.", "가구를 대 본 결과를 알린다.", "색만으로 방을 나누지 않는다."],
      prompt: "집 평면도(Floor plan): 평면 그림, 방 이름과 넓이, 고른 방의 가로·세로, 창과 문, 방향, 줄자와 가구 대 보기, 방 목록. 상태는 default, room-selected, furniture-fits, furniture-too-big, no-size, image-only, loading, failed. 치수를 글로도 쓴다.",
      source: 'mobile/FloorPlan.tsx',
      Demo: FloorPlanDemo,
    },
    {
      id: "loan-calculator",
      name: "대출 셈하기",
      english: "Loan calculator",
      description: "조건을 바꾸며 다달이 얼마가 드는지 미리 가늠한다.",
      behavior: ["칸을 고치면 바로 셈하고 다달이 갚을 돈을 가장 크게 쓴다.", "원금과 이자를 나눠 보인다.", "이자율이 1%포인트 오르면 얼마가 되는지 함께 쓴다.", "이자율은 사용자가 쓰거나 언제의 것인지 쓴다.", "빌릴 수 있다고 말하지 않고 어림이라고 쓴다."],
      specs: [{ value: "+1%포인트", label: "오를 때도" }, { value: "어림", label: "늘 쓰기" }],
      a11y: ["칸마다 이름과 단위가 있다.", "셈한 값은 고치기를 멈춘 뒤 한 번 알린다.", "막대 그림의 값은 글로도 쓴다.", "슬라이더를 쓰면 숫자 칸을 함께 둔다."],
      prompt: "대출 셈하기(Loan calculator): 집값과 가진 돈, 빌릴 돈, 이자율, 갚는 해, 갚는 방법, 다달이 갚을 돈, 이자를 모두 더한 값, 이자율이 오를 때, 셈에 넣지 않은 것. 상태는 default, incomplete, over-price, zero-interest, rate-up, invalid. 이자율이 오를 때를 함께 보인다.",
      source: 'mobile/LoanCalculator.tsx',
      Demo: LoanCalculatorDemo,
    },
    {
      id: "moving-cost",
      name: "이사에 드는 돈",
      english: "Moving cost",
      description: "보증금 말고 더 드는 돈과 언제 필요한지를 미리 안다.",
      behavior: ["돈이 필요한 날로 묶는다.", "가장 큰 숫자는 그날 있어야 할 돈이다.", "어림한 값은 \"어림\"이라고 쓰고 셈한 방법을 연다.", "안 드는 항목은 끄고 다시 켤 수 있다.", "돌려받을 보증금은 받는 날이 다르면 빼지 않는다."],
      specs: [{ value: "날마다", label: "필요한 돈" }, { value: "안 빼기", label: "늦게 받을 돈" }],
      a11y: ["묶음마다 제목과 더한 값이 있다.", "항목을 끄면 새 합계를 알린다.", "어림은 \"어림 40만원\"으로 읽는다."],
      prompt: "이사에 드는 돈(Moving cost): 내는 때(계약·잔금·들어간 뒤)로 묶은 항목, 값과 어림 표시, 셈한 까닭, 빼거나 고치기, 돌려받을 돈, 모두 더한 값, 때마다 필요한 돈. 상태는 default, estimated, edited, excluded, over-budget, incomplete. 돈이 필요한 날마다 더한다.",
      source: 'mobile/MovingCost.tsx',
      Demo: MovingCostDemo,
    },
    {
      id: "viewing-booking",
      name: "집 보러 가기",
      english: "Viewing booking",
      description: "되는 때를 골라 약속하고 가기 전에 알아야 할 것을 안다.",
      behavior: ["부탁한 것과 정해진 것을 나눠 쓴다.", "정해지기 전에는 \"답을 기다려요\"라고 쓴다.", "지금 사는 사람이 있으면 바로 바꾸기 어렵다고 쓴다.", "정확한 집 주소는 약속이 정해진 뒤에 보인다.", "앞뒤 약속과 가는 시간이 모자라면 알린다."],
      specs: [{ value: "기다림", label: "정해짐과 다름" }, { value: "주소", label: "정해진 뒤" }],
      a11y: ["날과 시각은 라디오 묶음이다.", "안 되는 때는 까닭을 읽는다.", "상태가 바뀌면 알린다.", "취소는 한 번 더 묻는다."],
      prompt: "집 보러 가기(Viewing booking): 집 이름, 되는 날과 시각, 직접 보기·영상으로 보기, 만날 곳, 함께 갈 사람 수, 물어볼 것, 확인 기다림, 바꾸기·취소. 상태는 choosing, requested, confirmed, declined, changed, listing-gone, past, failed. 정해졌는지 기다리는지 쓴다.",
      source: 'mobile/ViewingBooking.tsx',
      Demo: ViewingBookingDemo,
    },
    {
      id: "area-info",
      name: "동네 살펴보기",
      english: "Area info",
      description: "내가 자주 가는 곳을 기준으로 동네를 견준다.",
      behavior: ["동네에 점수를 매기지 않고 걸리는 시간과 수를 쓴다.", "시간은 언제 떠난 것인지(평일 오전 8시) 쓴다.", "내 곳은 직접 넣고 지울 수 있고 다른 사람에게 보이지 않는다.", "사는 사람의 형편이나 나라를 짐작하게 하는 정보는 넣지 않는다.", "오래된 정보는 때를 쓴다."],
      specs: [{ value: "분", label: "점수 대신" }, { value: "나만", label: "자주 가는 곳" }],
      a11y: ["\"일터, 지하철로 34분, 평일 오전 8시에 떠날 때\"로 읽는다.", "막대는 읽지 않고 값만 읽는다.", "더하거나 지우면 알린다."],
      prompt: "동네 살펴보기(Area info): 내 곳(일터·학교)과 가는 방법·걸리는 시간, 가까운 가게·병원·공원, 소리와 언덕 같은 것, 정보의 때와 곳, 견주기. 상태는 default, place-added, no-data, old-data, loading, failed. 언제 떠난 시간인지 쓴다.",
      source: 'mobile/AreaInfo.tsx',
      Demo: AreaInfoDemo,
    },
    {
      id: "lease-steps",
      name: "계약 할 일",
      english: "Lease steps",
      description: "언제까지 무엇을 해야 돈과 권리를 지키는지 안다.",
      behavior: ["마감은 날짜와 남은 날을 함께 쓴다.", "할 일마다 안 하면 무슨 일이 생기는지 한 줄로 쓴다.", "앞의 일이 끝나야 하는 것은 까닭을 쓰고 막는다.", "돈을 보내기 전에 확인할 것은 따로 크게 둔다.", "해당 없는 일은 지우지 않고 해당 없음으로 바꾼다."],
      specs: [{ value: "왜", label: "한 줄로" }, { value: "막힘", label: "까닭과 함께" }],
      a11y: ["단계는 순서 있는 목록이고 지금 단계를 읽는다.", "할 일은 체크박스와 마감을 함께 읽는다.", "늦은 일은 색과 \"3일 지남\"으로 쓴다."],
      prompt: "계약 할 일(Lease steps): 단계(보기·계약·잔금·들어간 뒤), 할 일과 마감, 필요한 서류, 왜 하는지, 위험 알림, 누가 하는지, 끝낸 날. 상태는 default, due-soon, overdue, blocked, done, not-applicable. 왜 해야 하는지 한 줄로 쓴다.",
      source: 'mobile/LeaseSteps.tsx',
      Demo: LeaseStepsDemo,
    },
    {
      id: "home-checklist",
      name: "집 확인하기",
      english: "Home checklist",
      description: "집마다 같은 것을 확인해 나중에 헷갈리지 않는다.",
      behavior: ["항목마다 어떻게 확인하는지 한 줄로 쓴다(\"물을 1분 틀어 보세요\"). 못 본 것은 괜찮음과 다르게 센다.", "문제가 있으면 메모와 사진 칸을 연다.", "인터넷이 없어도 적고 나중에 보낸다.", "들어가는 날 적은 것은 날짜와 함께 남겨 나갈 때 쓴다.", "점수를 매기지 않는다."],
      specs: [{ value: "못 봄", label: "따로 세기" }, { value: "1분", label: "확인하는 방법" }],
      a11y: ["항목마다 세 가지 중 하나를 고르는 라디오다.", "이름은 \"물이 잘 나오는지, 문제 있음\"이다.", "문제 수가 바뀌면 알린다."],
      prompt: "집 확인하기(Home checklist): 자리별 묶음(물·빛·소리·잠금), 괜찮음·문제 있음·못 봄, 메모와 사진, 문제 수, 다른 집과 견주기. 상태는 default, ok, problem, not-checked, photo-added, complete, offline. 못 본 것을 따로 센다.",
      source: 'mobile/HomeChecklist.tsx',
      Demo: HomeChecklistDemo,
    },
  ],
} satisfies KitGroup;
