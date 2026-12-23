import type { KitGroup } from '../types';
import { Demo as PlaceCardDemo } from './PlaceCard';
import { Demo as AddressFormDemo } from './AddressForm';
import { Demo as RouteStepsDemo } from './RouteSteps';
import { Demo as TransitArrivalsDemo } from './TransitArrivals';
import { Demo as BookingSlotsDemo } from './BookingSlots';
import { Demo as TicketPassDemo } from './TicketPass';
import { Demo as QueueTicketDemo } from './QueueTicket';
import { Demo as DeliveryOptionsDemo } from './DeliveryOptions';

// WSDS 1.9.0 명세 예제.
export default {
  platform: 'mobile',
  group: '장소 · 예약 · 배송',
  order: 34,
  items: [
    {
      id: "place-card",
      name: "장소 카드",
      english: "Place card",
      description: "가게·병원·도서관이 지금 여는지, 얼마나 먼지 보고 길 찾기·전화·저장을 하게 한다.",
      behavior: ["여는지는 \"영업 중\"만 쓰지 않고 \"오후 9시에 닫아요\"를 함께 쓴다.", "시간은 장소가 있는 곳의 시간대로 계산한다.", "시간을 모르면 \"시간을 확인하지 못했어요\"라고 쓰고 닫은 것처럼 보이지 않는다.", "위치를 허락하지 않으면 거리를 빼고 주소만 보인다.", "길 찾기는 기기의 지도 앱을 연다."],
      specs: [{ value: "닫는 시각", label: "영업 중과 함께" }, { value: "48px", label: "버튼" }],
      a11y: ["제목이 있는 article이고 상태를 색과 함께 글자로 쓴다.", "버튼 이름에 장소를 넣는다(\"한빛 도서관 전화하기\"). 저장은 눌림 상태를 알린다.", "요일별 시간은 표나 dl로 읽는다."],
      prompt: "장소 카드(Place card): 사진(선택), 이름과 종류, 지금 여는지와 닫는 시각, 거리와 걸리는 시간, 주소, 요일별 시간 펼치기, 길 찾기·전화·저장. 상태는 open, closing-soon, closed, hours-unknown, saved, no-location. 닫는 시각을 함께 쓴다.",
      source: 'mobile/PlaceCard.tsx',
      Demo: PlaceCardDemo,
    },
    {
      id: "address-form",
      name: "주소 입력",
      english: "Address form",
      description: "도로 이름이나 건물로 주소를 찾아 넣고 동·호수만 직접 쓰게 한다.",
      behavior: ["찾기는 버튼이나 엔터로 시작한다.", "고르면 우편번호와 기본 주소는 채워지고 초점은 상세 주소로 간다.", "못 찾으면 다르게 찾는 법과 직접 쓰기를 함께 준다.", "상세 주소가 없는 집도 있으므로 비워도 되게 한다.", "다시 찾아도 쓴 상세 주소는 지우지 않는다."],
      specs: [{ value: "3개", label: "찾은 주소 예시" }, { value: "비워도 됨", label: "상세 주소" }],
      a11y: ["찾은 개수를 한 번 알린다.", "결과는 목록 안의 버튼이고 도로명 주소와 지번 주소를 함께 읽는다.", "칸에 autocomplete(postal-code, address-line1, address-line2)를 단다.", "오류는 칸마다 무엇을 쓰면 되는지 말한다."],
      prompt: "주소 입력(Address form): 찾기 칸과 버튼, 찾은 주소 목록, 고른 주소와 우편번호, 상세 주소, 직접 쓰기, 최근 주소. 상태는 empty, searching, results, no-result, selected, manual, error. 직접 쓰기를 늘 둔다.",
      source: 'mobile/AddressForm.tsx',
      Demo: AddressFormDemo,
    },
    {
      id: "route-steps",
      name: "길 안내",
      english: "Route steps",
      description: "걷기·대중교통·차로 가는 길을 단계로 나눠 보이고 지금 단계를 알린다.",
      behavior: ["방법을 바꾸면 걸리는 시간을 나란히 보여 고르게 한다.", "따라가기에서는 지금 단계를 크게 두고 다음 단계를 한 줄로 보인다.", "길을 벗어나면 까닭을 쓰고 다시 찾는다.", "계단이 있는 길은 글자로 알리고 피하는 길을 고를 수 있다.", "위치는 따라가는 동안만 쓰고 끝나면 멈춘다."],
      specs: [{ value: "3가지", label: "가는 방법" }, { value: "1단계씩", label: "알림" }],
      a11y: ["순서 목록이고 지금 단계는 aria-current=\"step\"이다.", "방향은 화살표 그림과 함께 \"왼쪽으로\"를 쓴다.", "단계가 바뀔 때만 알린다.", "지도가 없어도 목록만으로 갈 수 있다."],
      prompt: "길 안내(Route steps): 출발·도착, 걸리는 시간과 도착 시각, 가는 방법 고르기, 단계 목록(할 일·거리·갈아타기), 지금 단계, 도착. 상태는 default, following, off-route, delayed, arrived, no-route. 지도 없이 목록만으로 갈 수 있게 한다.",
      source: 'mobile/RouteSteps.tsx',
      Demo: RouteStepsDemo,
    },
    {
      id: "transit-arrivals",
      name: "도착 정보",
      english: "Transit arrivals",
      description: "정류장에 오는 차의 남은 시간과 붐비는 정도를 알려 기다릴지 정하게 한다.",
      behavior: ["실시간인지 시간표인지 줄마다 글자로 쓴다.", "기준 시각을 보이고 1분이 넘게 새로 받지 못하면 \"3분 전 정보\"로 바꾼다.", "1분 안이면 \"곧 도착\"을 쓴다.", "운행이 끝나면 첫차 시각을 보인다.", "자주 타는 노선은 위로 고정할 수 있다."],
      specs: [{ value: "줄마다", label: "실시간·시간표" }, { value: "기준 시각", label: "늘 보임" }],
      a11y: ["줄마다 \"101번, 시청 방향, 4분 뒤, 두 정류장 전, 여유\"를 한 번에 읽는다.", "남은 시간이 줄 때마다 알리지 않고 새로고침 결과와 곧 도착만 알린다.", "노선 색과 함께 번호를 쓴다."],
      prompt: "도착 정보(Transit arrivals): 정류장 이름과 방향, 노선 번호·행선지, 남은 시간과 정류장 수, 붐비는 정도, 저상 버스 표시, 새로고침과 기준 시각. 상태는 live, arriving, scheduled(시간표), stale, ended, failed. 기준 시각을 보인다.",
      source: 'mobile/TransitArrivals.tsx',
      Demo: TransitArrivalsDemo,
    },
    {
      id: "booking-slots",
      name: "예약 시간 고르기",
      english: "Booking slots",
      description: "식당·병원·상담의 빈 시간을 보고 하나를 잡는다.",
      behavior: ["인원을 먼저 받고 맞는 시간만 고를 수 있게 한다.", "찬 시간은 숨기지 않고 \"마감\"이라고 쓴다.", "남은 자리는 실제 값만 쓰고 재촉하려고 꾸미지 않는다.", "고르면 버튼에 \"12월 24일 오후 6시, 2명 예약\"처럼 다시 적는다.", "그사이 다른 사람이 잡으면 까닭과 가까운 시간을 보인다."],
      specs: [{ value: "5일", label: "한 번에" }, { value: "마감", label: "숨기지 않음" }],
      a11y: ["날짜와 시간은 각각 radiogroup이다.", "시간 이름은 \"오후 6시, 2자리 남음\"이고 마감은 고를 수 없음을 알린다.", "날짜를 바꾸면 빈 시간 수를 한 번 알린다.", "시간대가 다르면 함께 읽는다."],
      prompt: "예약 시간 고르기(Booking slots): 인원, 날짜 줄, 시간 묶음(오전·오후·저녁), 시간 칸(남은 자리), 빈자리 알림 받기, 고른 내용과 예약 버튼. 상태는 available, few-left, full, selected, closed-day, held, expired. 예약 버튼에 고른 내용을 다시 적는다.",
      source: 'mobile/BookingSlots.tsx',
      Demo: BookingSlotsDemo,
    },
    {
      id: "ticket-pass",
      name: "탑승권·입장권",
      english: "Ticket pass",
      description: "들어갈 때 필요한 코드와 시간·자리를 한 장에 보인다.",
      behavior: ["코드는 어두운 테마에서도 흰 바탕에 검은색으로 보인다(기계가 읽는 그림이라 테마 토큰을 쓰지 않는다). 인터넷이 없어도 열린다.", "시간이나 문이 바뀌면 바뀐 앞뒤를 함께 쓴다.", "이미 썼거나 지난 표는 코드를 가리고 까닭을 쓴다.", "화면 밝게는 사용자가 누를 때만 켜고 나가면 되돌린다.", "확인은 서버나 입구 기계가 한다."],
      specs: [{ value: "번호", label: "코드 옆 글자" }, { value: "흰 바탕", label: "코드 색" }],
      a11y: ["읽는 차례는 상태, 제목, 시간, 자리, 번호다.", "코드 그림의 대체 글은 \"입장 QR 코드\"이고 같은 뜻의 번호를 글자로 둔다.", "여러 장이면 \"2장 가운데 1번째\"를 알린다."],
      prompt: "탑승권·입장권(Ticket pass): 종류, 제목, 출발·도착이나 날짜·장소, 자리·문, QR 코드와 번호, 쓸 수 있는 상태, 여러 장 넘기기, 화면 밝게. 상태는 upcoming, ready, used, changed, expired, offline. 코드 옆에 번호를 글자로 둔다.",
      source: 'mobile/TicketPass.tsx',
      Demo: TicketPassDemo,
    },
    {
      id: "queue-ticket",
      name: "대기 번호",
      english: "Queue ticket",
      description: "줄을 서지 않고 순서를 기다리고, 가까워지면 알 수 있게 한다.",
      behavior: ["앞에 남은 팀을 가장 크게, 예상 시간은 \"약 15분\"처럼 어림으로 쓴다.", "두 팀이 남으면 알린다.", "부르면 어디로 언제까지 가야 하는지 보인다.", "놓치면 바로 없애지 않고 할 수 있는 일을 준다.", "취소는 한 번 묻는다."],
      specs: [{ value: "2팀", label: "미리 알림" }, { value: "약", label: "예상 시간" }],
      a11y: ["\"내 번호 27번, 앞에 3팀, 약 15분\"을 한 문장으로 읽는다.", "남은 팀이 바뀔 때마다 읽지 않고 가까움·부름·놓침만 알린다.", "부르면 색·소리와 함께 글자로 알린다."],
      prompt: "대기 번호(Queue ticket): 대기 번호, 앞에 남은 팀, 예상 시간, 알림 켜기, 미루기, 취소, 불렀을 때 할 일. 상태는 waiting, near, called, missed, postponed, cancelled, done. 부르면 어디로 가야 하는지 쓴다.",
      source: 'mobile/QueueTicket.tsx',
      Demo: QueueTicketDemo,
    },
    {
      id: "delivery-options",
      name: "배송 방법 고르기",
      english: "Delivery options",
      description: "배송 방법마다 도착하는 날과 값을 견주고 받을 곳까지 정한다.",
      behavior: ["\"2~3일\" 대신 \"12월 26일 토요일 도착\"을 쓴다.", "값은 처음부터 보이고 무료면 \"무료\"라고 쓴다.", "비싼 방법을 미리 고르지 않는다.", "고를 수 없는 방법은 까닭을 쓴다.", "문 앞에 두기를 고르면 짧은 메모를 받는다."],
      specs: [{ value: "날짜", label: "도착 표시" }, { value: "가장 싼 것", label: "처음 값" }],
      a11y: ["radiogroup이고 이름은 \"빠른 배송, 내일 도착, 3,000원\"이다.", "고르면 바뀐 합계를 한 번 알린다.", "메모 칸은 고른 뒤에 바로 다음 차례에 나온다."],
      prompt: "배송 방법 고르기(Delivery options): 방법(보통·빠른·가져가기), 도착 날짜, 값, 마감 시각, 받는 방법(문 앞·직접·보관함), 못 고르는 까닭. 상태는 default, selected, unavailable, cutoff-soon, free. 도착하는 날짜를 쓴다.",
      source: 'mobile/DeliveryOptions.tsx',
      Demo: DeliveryOptionsDemo,
    },
  ],
} satisfies KitGroup;
