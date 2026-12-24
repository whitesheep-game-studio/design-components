import type { KitGroup } from '../types';
import { Demo as TrailCardDemo } from './TrailCard';
import { Demo as ElevationProfileDemo } from './ElevationProfile';
import { Demo as HikeTrackerDemo } from './HikeTracker';
import { Demo as TurnaroundTimeDemo } from './TurnaroundTime';
import { Demo as PackWeightDemo } from './PackWeight';
import { Demo as CampsitePickerDemo } from './CampsitePicker';
import { Demo as FireCheckDemo } from './FireCheck';
import { Demo as TrailReportDemo } from './TrailReport';

// 캠핑·등산: WSDS 1.21.0 명세 예제.
export default {
  platform: 'mobile',
  group: '캠핑·등산',
  order: 69,
  items: [
    {
      id: "trail-card",
      name: "등산길 고르기",
      english: "Trail card",
      description: "나에게 맞는 길을 고른다.",
      behavior: ["닫힌 길은 까닭과 언제까지인지 맨 위에 쓰고 고를 수 없게 한다.", "걸리는 때는 쉬지 않고 걸은 어림이라고 쓴다.", "어려운 까닭을 말로 쓴다.", "별점으로 줄 세우지 않는다."],
      specs: [{ value: "맨 위", label: "닫힌 까닭" }, { value: "어림", label: "걸리는 때" }],
      a11y: ["길마다 이름이 있는 묶음이다.", "고르기 이름에 길을 넣는다.", "닫힘은 그림과 글로 쓴다."],
      prompt: "등산길 고르기(Trail card): 닫힘과 까닭, 길 이름, 거리, 오르막, 걸리는 때, 어려운 곳, 화장실과 물, 이 길로 가기. 상태는 default, selected, closed, partly-closed, loading, empty, offline, error. 어림이라고 쓴다.",
      source: 'mobile/TrailCard.tsx',
      Demo: TrailCardDemo,
    },
    {
      id: "elevation-profile",
      name: "높이 그림",
      english: "Elevation profile",
      description: "힘을 어디서 아낄지 안다.",
      behavior: ["가파른 곳은 색과 무늬, 글로 함께 표시한다.", "고른 자리의 거리와 높이, 다음 쉬는 곳을 쓴다.", "가로와 세로의 배율이 다르다고 쓴다.", "같은 것을 구간 목록으로도 보인다."],
      specs: [{ value: "색, 무늬, 글", label: "가파른 곳" }, { value: "화살표 키", label: "옮기기" }],
      a11y: ["그림은 화살표 키로 옮기며 읽는다.", "구간 목록으로 바꿀 수 있다."],
      prompt: "높이 그림(Elevation profile): 오르막과 내리막 더한 값, 높이 그림, 가파른 곳, 쉬는 곳, 구간 목록, 지금 자리. 상태는 default, point-selected, with-position, table, loading, error. 구간 목록을 함께 둔다.",
      source: 'mobile/ElevationProfile.tsx',
      Demo: ElevationProfileDemo,
    },
    {
      id: "hike-tracker",
      name: "걷는 중",
      english: "Hike tracker",
      description: "지금 어디인지, 계속 가도 되는지 안다.",
      behavior: ["남은 거리와 때를 가장 크게 쓴다.", "위치 번호를 늘 보인다.", "신호가 끊기면 마지막 자리와 그때를 쓰고, 지금 자리라고 하지 않는다.", "길을 벗어나면 멈춰 보라고 쓴다.", "끝내기 전에 묻는다."],
      specs: [{ value: "늘 보임", label: "위치 번호" }, { value: "때와 함께", label: "마지막 자리" }],
      a11y: ["한 손과 장갑으로 누를 만큼 크다.", "벗어났을 때만 소리로 알린다.", "위치 번호는 한 자씩 읽는다."],
      prompt: "걷는 중(Hike tracker): 남은 거리와 때, 온 거리, 지금 자리와 위치 번호, 돌아설 때, 길을 벗어남, 멈추기, 끝내기. 상태는 walking, paused, off-trail, no-signal, low-battery, finishing, finished, loading, error. 마지막으로 안 때를 쓴다.",
      source: 'mobile/HikeTracker.tsx',
      Demo: HikeTrackerDemo,
    },
    {
      id: "turnaround-time",
      name: "돌아설 때",
      english: "Turnaround time",
      description: "언제 돌아서야 하는지 떠나기 전에 정한다.",
      behavior: ["돌아설 때를 가장 크게 쓴다.", "해 지기 두 시간 전에 내려오게 셈하고 어떻게 셌는지 보인다.", "늦으면 더 짧은 길을 보라고 쓴다.", "꼭대기에 못 가도 돌아선다고 쓴다.", "어림이라고 쓴다."],
      specs: [{ value: "2시간 전", label: "다 내려오는 때" }, { value: "어림", label: "셈" }],
      a11y: ["때가 바뀌면 조용히 알린다.", "오전과 오후를 읽는다.", "늦었는지는 글로 쓴다."],
      prompt: "돌아설 때(Turnaround time): 돌아설 때, 떠나는 때, 해 지는 때, 걸리는 때, 남기는 때, 셈, 알림. 상태는 default, tight, too-late, now, passed, reminder-on, saving, failed, invalid. 셈을 보인다.",
      source: 'mobile/TurnaroundTime.tsx',
      Demo: TurnaroundTimeDemo,
    },
    {
      id: "pack-weight",
      name: "배낭 무게",
      english: "Pack weight",
      description: "덜 것과 나눌 것을 찾는다.",
      behavior: ["더한 무게를 사람마다 쓴다.", "무거운 것부터 세운다.", "무게를 모르는 것은 0으로 세지 않고 몇 개인지 쓴다.", "알맞은 무게를 정해 주지 않는다.", "옮기고 뺀 것은 되돌릴 수 있다."],
      specs: [{ value: "무거운 것부터", label: "차례" }, { value: "따로 셈", label: "모르는 무게" }],
      a11y: ["막대는 숨기고 무게를 글로 읽힌다.", "고르기 이름에 물건을 넣는다.", "바뀐 무게를 알린다."],
      prompt: "배낭 무게(Pack weight): 사람마다 무게, 물건마다 무게와 누가, 무거운 차례, 옮기기, 빼기, 되돌리기, 더하기. 상태는 default, moved, removed, undone, invalid, unknown-weight, loading, empty, error. 모르는 무게를 따로 센다.",
      source: 'mobile/PackWeight.tsx',
      Demo: PackWeightDemo,
    },
    {
      id: "campsite-picker",
      name: "야영 자리 고르기",
      english: "Campsite picker",
      description: "바닥과 그늘, 화장실까지 보고 고른다.",
      behavior: ["그림과 목록이 같은 것을 고른다.", "찬 자리는 무늬와 글로 표시한다.", "사람 수에 작으면 까닭을 쓴다.", "값은 하룻밤과 모두 더한 값을 함께 쓴다.", "골라도 예약한 것은 아니라고 쓴다."],
      specs: [{ value: "그림과 목록", label: "고르는 곳" }, { value: "모두 더한 값", label: "함께 쓰는 것" }],
      a11y: ["자리마다 이름과 바닥, 상태를 읽는다.", "화살표 키로 옮긴다.", "목록만으로 고를 수 있다."],
      prompt: "야영 자리 고르기(Campsite picker): 날짜와 사람 수, 자리 그림, 자리마다 바닥·그늘·전기·물까지, 값, 고르기. 상태는 default, selected, taken, too-small, sold-out, holding, failed, loading, offline, error. 목록을 함께 둔다.",
      source: 'mobile/CampsitePicker.tsx',
      Demo: CampsitePickerDemo,
    },
    {
      id: "fire-check",
      name: "불 피우기 전에",
      english: "Fire safety check",
      description: "산불과 가스 중독을 막는다.",
      behavior: ["안 되는 곳이면 살필 것을 보이지 않고 안 된다고만 쓴다.", "텐트 안에서는 화로와 버너를 피우지 않는다고 늘 보인다.", "바람이 세면 그만두게 한다.", "끄는 일은 물, 젓기, 만져 보기 차례다.", "안전하다고 보증하지 않는다."],
      specs: [{ value: "늘 보임", label: "텐트 안 금지" }, { value: "물, 젓기, 만져 보기", label: "끄는 차례" }],
      a11y: ["안 됨은 그림과 글로 쓴다.", "체크박스 이름에 무엇인지 넣는다.", "바뀐 것을 알린다."],
      prompt: "불 피우기 전에(Fire safety check): 어디서 피우나요, 안 되는 곳과 까닭, 피우기 전 살필 것, 텐트 안 금지, 끄는 차례, 다 껐어요. 상태는 default, not-allowed, checking, all-checked, windy, putting-out, out, offline. 끄는 차례까지 보인다.",
      source: 'mobile/FireCheck.tsx',
      Demo: FireCheckDemo,
    },
    {
      id: "trail-report",
      name: "길 상황",
      english: "Trail report",
      description: "얼음이나 막힌 곳을 미리 안다.",
      behavior: ["언제 본 것인지를 내용보다 먼저 쓴다.", "사흘이 지난 것은 옛것이라고 쓴다.", "아직 그렇다는 사람 수와 마지막 때를 쓴다.", "공원이 알린 것과 사람이 쓴 것을 가른다.", "글이 없다고 안전하다고 하지 않는다."],
      specs: [{ value: "먼저", label: "본 때" }, { value: "사흘", label: "옛것이 되는 때" }],
      a11y: ["때는 time 요소로 쓴다.", "아직 그래요 이름에 무엇인지 넣는다.", "보낸 뒤 제목으로 초점을 옮긴다."],
      prompt: "길 상황(Trail report): 요즘 상황 줄임, 종류로 보기, 글마다 언제·어디·무엇, 아직 그래요, 알리기. 상태는 default, filtered, old-reports, writing, invalid, sending, sent, failed, empty, loading, offline, error. 본 때를 먼저 쓴다.",
      source: 'mobile/TrailReport.tsx',
      Demo: TrailReportDemo,
    },
  ],
} satisfies KitGroup;
