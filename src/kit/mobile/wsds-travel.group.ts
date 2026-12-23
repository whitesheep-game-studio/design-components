import type { KitGroup } from '../types';
import { Demo as StaySearchDemo } from './StaySearch';
import { Demo as StayCardDemo } from './StayCard';
import { Demo as RoomOptionsDemo } from './RoomOptions';
import { Demo as FareCalendarDemo } from './FareCalendar';
import { Demo as FlightResultsDemo } from './FlightResults';
import { Demo as TripItineraryDemo } from './TripItinerary';
import { Demo as BookingDetailDemo } from './BookingDetail';
import { Demo as PackingListDemo } from './PackingList';

// WSDS 1.12.0 명세 예제.
export default {
  platform: 'mobile',
  group: '여행·숙박',
  order: 42,
  items: [
    {
      id: "stay-search",
      name: "숙소 찾기",
      english: "Stay search",
      description: "장소·날짜·사람 수를 한 자리에서 정하고 바로 찾게 한다.",
      behavior: ["나오는 날을 들어가는 날보다 앞으로 고르면 다음 날로 맞추고 그렇게 했다고 쓴다.", "며칠 밤인지 늘 보인다.", "아이를 넣으면 나이를 묻고 까닭(요금과 침대)을 쓴다.", "찾기 버튼에 정한 조건을 요약해 쓴다.", "결과가 없으면 조건을 지우지 않고 무엇을 바꾸면 되는지 하나씩 보인다."],
      specs: [{ value: "몇 박", label: "늘 보임" }, { value: "조건", label: "버튼에 요약" }],
      a11y: ["칸마다 이름이 있다.", "사람 수는 버튼과 숫자로 바꾸고 바뀐 수를 알린다.", "날짜가 바뀌면 \"2박\"을 함께 알린다.", "오류는 칸에 잇고 첫 칸으로 간다."],
      prompt: "숙소 찾기(Stay search): 갈 곳, 들어가는 날과 나오는 날, 며칠 밤인지, 어른·아이 수와 아이 나이, 방 수, 찾기 버튼, 최근에 찾은 것. 상태는 default, incomplete, date-conflict, too-many-guests, searching, no-result, offline. 버튼에 조건을 요약해 쓴다.",
      source: 'mobile/StaySearch.tsx',
      Demo: StaySearchDemo,
    },
    {
      id: "stay-card",
      name: "숙소 카드",
      english: "Stay card",
      description: "모두 더한 값과 취소 조건을 보고 자세히 볼지 정한다.",
      behavior: ["값은 세금과 봉사료까지 더한 묵는 동안의 값이 가장 크다.", "하룻밤 값은 그 아래에 작게 쓴다.", "돈을 받고 위에 올린 숙소는 광고라고 쓴다.", "\"1개 남음\"은 실제 수일 때만 쓴다.", "방이 다 찼으면 값을 지우고 가까운 빈 날을 보인다."],
      specs: [{ value: "모두 더한 값", label: "가장 크게" }, { value: "광고", label: "글로 표시" }],
      a11y: ["이름이 제목이고 카드를 여는 링크다.", "사진은 숙소 이름과 다른 정보를 줄 때만 설명한다.", "평점은 \"5점 만점에 4.6, 후기 120개\"로 읽는다.", "저장 버튼 이름에 숙소를 넣는다."],
      prompt: "숙소 카드(Stay card): 사진, 이름과 종류, 자리와 거리, 평점과 후기 수, 모두 더한 값과 며칠 밤, 취소 조건, 저장, 광고 표시. 상태는 default, saved, sold-out, price-changed, ad, image-missing, loading. 모두 더한 값을 가장 크게 쓴다.",
      source: 'mobile/StayCard.tsx',
      Demo: StayCardDemo,
    },
    {
      id: "room-options",
      name: "방 고르기",
      english: "Room options",
      description: "침대·사람 수·취소 조건의 차이를 보고 방 하나를 고르게 한다.",
      behavior: ["취소 조건은 \"12월 28일 오후 6시까지 무료\"처럼 날짜와 시각으로 쓴다.", "취소가 안 되는 요금은 고르기 전에 그렇게 쓴다.", "싼 것을 미리 고르지 않는다.", "사람 수보다 작은 방은 고를 수 없고 까닭을 쓴다.", "고른 뒤 값이 바뀌면 앞의 값과 새 값을 함께 보이고 다시 묻는다."],
      specs: [{ value: "날짜와 시각", label: "취소 조건" }, { value: "까닭", label: "못 고르는 방" }],
      a11y: ["방마다 제목이 있고 요금은 라디오 묶음이다.", "이름은 \"두 침대 방, 무료 취소, 2박 184,000원\"이다.", "고를 수 없는 까닭을 설명으로 잇는다.", "값이 바뀌면 알린다."],
      prompt: "방 고르기(Room options): 방 이름, 침대와 넓이, 묵을 수 있는 사람 수, 조건별 요금(취소 되는 것·안 되는 것), 아침 식사, 돈 내는 때, 고르기, 모두 더한 값. 상태는 default, selected, sold-out, too-small, price-changed, loading, failed. 취소할 수 있는 마지막 때를 쓴다.",
      source: 'mobile/RoomOptions.tsx',
      Demo: RoomOptionsDemo,
    },
    {
      id: "fare-calendar",
      name: "날짜별 값 달력",
      english: "Fare calendar",
      description: "떠나는 날을 옮기면 얼마나 달라지는지 보고 날짜를 고르게 한다.",
      behavior: ["값은 만 원 단위로 줄여 쓰고 고르면 정확한 값을 보인다.", "가장 싼 날은 색과 함께 \"최저\"라고 쓴다.", "값을 모르는 날은 비우지 않고 \"–\"로 쓴다.", "값은 어림이고 언제 확인한 것인지 쓴다.", "고른 뒤 실제 값이 다르면 알린다."],
      specs: [{ value: "최저", label: "색과 글로" }, { value: "–", label: "값을 모르는 날" }],
      a11y: ["grid 역할이고 화살표로 하루·한 주를 움직인다.", "칸은 \"1월 14일 목요일, 9만 8천 원, 가장 싼 날\"로 읽는다.", "비행기가 없는 날은 까닭을 읽는다."],
      prompt: "날짜별 값 달력(Fare calendar): 달 이름과 이전·다음, 날짜 칸과 값, 가장 싼 날 표시, 고른 날, 값의 기준(한 사람·편도), 값을 확인한 때. 상태는 default, selected, cheapest, no-flight, not-loaded, loading, failed. 값의 기준을 달력 위에 쓴다.",
      source: 'mobile/FareCalendar.tsx',
      Demo: FareCalendarDemo,
    },
    {
      id: "flight-results",
      name: "비행기 편 고르기",
      english: "Flight results",
      description: "떠나고 닿는 때와 갈아타는 시간을 보고 한 편을 고르게 한다.",
      behavior: ["시각은 그곳의 시각이고 다음 날 닿으면 \"+1일\"을 글로 쓴다.", "갈아타기는 횟수와 함께 어디서 얼마나 기다리는지 쓴다.", "짐이 빠진 값이면 값 옆에 쓴다.", "정렬 기준을 늘 보이고, 바꾸면 맨 위로 가서 알린다.", "싼 편이 밤을 넘기면 그렇게 쓴다."],
      specs: [{ value: "기다리는 시간", label: "갈아탈 때" }, { value: "짐값", label: "값 옆에" }],
      a11y: ["편마다 한 문장으로 읽는다: \"오전 9시 10분 떠나 오전 10시 20분 닿음, 바로 가기, 98,000원\". 화살표 그림은 읽지 않는다.", "정렬 결과를 알린다."],
      prompt: "비행기 편 고르기(Flight results): 정렬(싼 것·짧은 것·일찍 떠나는 것), 떠나는 때와 닿는 때, 걸리는 시간, 갈아타는 곳과 기다리는 시간, 항공사, 짐 포함 여부, 모두 더한 값, 고르기. 상태는 default, next-day, long-layover, few-seats, sold-out, price-changed, loading, empty, failed. 갈아타며 기다리는 시간을 쓴다.",
      source: 'mobile/FlightResults.tsx',
      Demo: FlightResultsDemo,
    },
    {
      id: "trip-itinerary",
      name: "여행 일정",
      english: "Trip itinerary",
      description: "다음에 어디로 가야 하는지와 그 사이 걸리는 시간을 안다.",
      behavior: ["지금 할 일을 가장 먼저 보인다.", "두 일 사이에 가는 시간이 모자라면 몇 분이 모자라는지 쓴다.", "시각은 그곳의 시각이다.", "예약이 바뀌면 앞 시각과 새 시각을 함께 보인다.", "인터넷 없이도 열리게 저장하고 언제 받은 것인지 쓴다."],
      specs: [{ value: "가는 시간", label: "두 일 사이" }, { value: "오프라인", label: "받은 때와 함께" }],
      a11y: ["날짜는 탭, 일은 순서 있는 목록이다.", "지금 할 일은 \"지금\"이라고 읽는다.", "겹침은 두 일의 이름을 함께 알린다.", "옮긴 뒤 새 순서를 알린다."],
      prompt: "여행 일정(Trip itinerary): 날짜 고르기, 시각과 할 일, 자리, 다음까지 걸리는 시간, 예약 번호, 빈 시간, 겹침 알림, 더하기, 오프라인 저장 표시. 상태는 default, now, done, conflict, too-tight, changed, empty, offline. 다음 일까지 가는 시간을 보인다.",
      source: 'mobile/TripItinerary.tsx',
      Demo: TripItineraryDemo,
    },
    {
      id: "booking-detail",
      name: "예약 내용",
      english: "Booking detail",
      description: "언제까지 무료로 바꾸거나 취소하는지 알고 스스로 하게 한다.",
      behavior: ["취소를 누르면 돌려받을 돈과 빠지는 돈, 들어오는 때를 먼저 보이고 한 번 더 묻는다.", "무료로 취소되는 마지막 때를 늘 쓴다.", "취소를 어렵게 숨기지 않는다.", "숙소가 바꾼 것은 받아들이기 전까지 앞의 내용으로 남는다.", "번호는 누르면 복사된다."],
      specs: [{ value: "돌려받을 돈", label: "취소하기 전" }, { value: "마지막 때", label: "무료 취소" }],
      a11y: ["상태는 글자로 쓴다.", "번호는 한 자씩 읽을 수 있게 띄운다.", "취소 확인의 첫 초점은 그대로 두기다.", "끝나면 돌려받을 돈과 때를 알린다."],
      prompt: "예약 내용(Booking detail): 예약 상태와 번호, 이름, 들어가고 나오는 때, 자리, 낸 돈, 취소 조건의 단계, 지금 취소하면 돌려받는 돈, 바꾸기, 취소, 연락. 상태는 confirmed, waiting, free-cancel, partial-refund, no-refund, cancelled, changed-by-host, failed, offline. 지금 취소하면 돌려받을 돈을 먼저 쓴다.",
      source: 'mobile/BookingDetail.tsx',
      Demo: BookingDetailDemo,
    },
    {
      id: "packing-list",
      name: "챙길 것",
      english: "Packing list",
      description: "빠뜨리면 안 되는 것부터 챙기고 남은 수를 안다.",
      behavior: ["챙긴 것은 지우지 않고 아래로 옮기지도 않는다.", "여권·표·약처럼 꼭 필요한 것은 따로 세어 남았으면 알린다.", "추천은 까닭과 함께 보이고 더하기를 눌러야 들어온다.", "함께 가면 누가 챙기는지 쓴다.", "다음 여행에 다시 쓰게 저장한다."],
      specs: [{ value: "꼭 필요한 것", label: "따로 세기" }, { value: "추천", label: "눌러야 들어옴" }],
      a11y: ["체크박스 목록이고 이름은 \"여권, 꼭 필요함\"이다.", "남은 수는 바뀔 때 알린다.", "더한 뒤 칸은 비우고 초점은 그대로 둔다."],
      prompt: "챙길 것(Packing list): 묶음(꼭 필요한 것·옷·씻는 것), 물건과 수, 누가 챙기는지, 남은 수, 더하기, 날씨나 가는 곳에 따른 추천과 까닭. 상태는 default, all-packed, must-missing, suggested, empty, offline. 꼭 필요한 것을 따로 센다.",
      source: 'mobile/PackingList.tsx',
      Demo: PackingListDemo,
    },
  ],
} satisfies KitGroup;
