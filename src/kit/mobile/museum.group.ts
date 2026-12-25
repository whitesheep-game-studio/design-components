import type { KitGroup } from '../types';
import { Demo as ExhibitFinderDemo } from './ExhibitFinder';
import { Demo as VisitRouteDemo } from './VisitRoute';
import { Demo as GalleryMapDemo } from './GalleryMap';
import { Demo as ExhibitLabelDemo } from './ExhibitLabel';
import { Demo as AudioGuideDemo } from './AudioGuide';
import { Demo as ArtworkZoomDemo } from './ArtworkZoom';
import { Demo as CrowdTimesDemo } from './CrowdTimes';
import { Demo as VisitKeepsakeDemo } from './VisitKeepsake';

// 박물관·전시: WSDS 1.25.0 명세 예제.
export default {
  platform: 'mobile',
  group: '박물관·전시',
  order: 83,
  items: [
    {
      id: "exhibit-finder",
      name: "전시 찾기",
      english: "Exhibit finder",
      description: "가서야 끝난 것을 알지 않는다.",
      behavior: ["오늘 여는지와 마지막 들어가는 때를 먼저 쓴다.", "무엇을 보는 전시인지 한 줄로 쉽게 쓴다.", "휠체어, 수어, 음성 해설, 쉬운 글이 있는지 거를 수 있다.", "끝나는 날에 요일을 쓴다.", "무료인지 값을 쓴다."],
      specs: [{ value: "먼저", label: "오늘 여는지" }, { value: "거를 수 있음", label: "수어와 음성 해설" }],
      a11y: ["거르면 남은 수를 알린다.", "버튼 이름에 전시를 넣는다.", "상태는 글로 쓴다."],
      prompt: "전시 찾기(Exhibit finder): 오늘 여는지, 전시마다 무엇·언제까지·값·걸리는 때, 거르기, 함께 가는 사람, 알림. 상태는 default, filtered, no-match, ending-soon, closed-today, sold-out, upcoming, loading, empty, offline, error. 마지막 들어가는 때를 쓴다.",
      source: 'mobile/ExhibitFinder.tsx',
      Demo: ExhibitFinderDemo,
    },
    {
      id: "visit-route",
      name: "관람 길 고르기",
      english: "Visit route",
      description: "지치기 전에 보고 싶은 것을 본다.",
      behavior: ["가진 시간을 먼저 묻는다.", "보는 때와 걷는 때를 함께 센다.", "쉬는 자리와 화장실을 길에 넣는다.", "계단 없는 길을 고를 수 있다.", "닫힌 방은 빼고 다시 잇는다.", "건너뛰어도 되고 다 못 봤다고 나무라지 않는다."],
      specs: [{ value: "먼저 물음", label: "있을 수 있는 때" }, { value: "길에 넣음", label: "쉬는 자리" }],
      a11y: ["길은 라디오이고 때와 볼 것의 수를 읽는다.", "볼 것은 순서 있는 목록이다.", "다음으로 가면 이름을 알린다."],
      prompt: "관람 길 고르기(Visit route): 있을 수 있는 때, 길마다 볼 것·걷는 때·쉬는 자리, 계단 없음, 지금 볼 것, 건너뛰기, 남은 때. 상태는 default, selected, too-long, walking, skipped, room-closed, resting, finished, offline. 쉬는 자리를 넣는다.",
      source: 'mobile/VisitRoute.tsx',
      Demo: VisitRouteDemo,
    },
    {
      id: "gallery-map",
      name: "전시실 지도",
      english: "Gallery map",
      description: "방과 화장실, 승강기를 헤매지 않고 찾는다.",
      behavior: ["지도와 같은 것을 목록으로 준다.", "지금 자리는 모르면 가까운 방을 고르게 한다.", "가는 길은 \"승강기로 2층, 왼쪽 두 번째\"처럼 말로 쓴다.", "닫힌 방을 표시한다.", "계단 없는 길을 고르면 그것만 보인다."],
      specs: [{ value: "같은 말", label: "지도와 목록" }, { value: "말로도", label: "가는 길" }],
      a11y: ["지도는 그림이고 목록이 같은 말을 한다.", "층은 묶음 버튼이다.", "고른 방의 가는 말을 알린다."],
      prompt: "전시실 지도(Gallery map): 층 고르기, 방과 지금 자리, 찾는 것, 가는 말, 승강기와 화장실, 닫힌 곳, 목록. 상태는 default, floor-changed, selected, room-closed, no-position, step-free, not-found, offline. 가는 길을 말로도 쓴다.",
      source: 'mobile/GalleryMap.tsx',
      Demo: GalleryMapDemo,
    },
    {
      id: "exhibit-label",
      name: "작품 설명",
      english: "Exhibit label",
      description: "어려운 이름표 앞에서 지나치지 않는다.",
      behavior: ["한 줄로 무엇인지 먼저 쓴다.", "쉬운 글과 자세한 글을 고를 수 있다.", "모르는 것은 \"모름\"이라고 쓰고 지어내지 않는다.", "어디를 보면 좋은지 하나를 알려 준다.", "찍어도 되는지와 플래시를 쓰면 안 되는지 쓴다.", "자리가 바뀌거나 빌려준 것은 그렇게 쓴다."],
      specs: [{ value: "쉬운 글", label: "먼저 보임" }, { value: "그대로 씀", label: "모르는 것" }],
      a11y: ["작품 이름은 제목이다.", "그림에는 보이는 것을 말로 쓴다.", "글을 바꾸면 처음으로 초점을 옮긴다."],
      prompt: "작품 설명(Exhibit label): 이름, 만든 때와 사람, 쉬운 설명, 더 읽기, 볼 곳, 찍어도 되는지, 글자 크기, 다른 말. 상태는 default, easy, detailed, unknown-maker, photo-ok, no-photo, replaced, saved, loading, offline, error. 모르면 모른다고 쓴다.",
      source: 'mobile/ExhibitLabel.tsx',
      Demo: ExhibitLabelDemo,
    },
    {
      id: "audio-guide",
      name: "오디오 안내",
      english: "Audio guide",
      description: "눈을 화면에서 떼고 작품을 본다.",
      behavior: ["작품 곁의 번호를 직접 칠 수 있다.", "들은 말을 모두 글로도 준다.", "보이는 것을 말로 풀어 주는 해설을 따로 고를 수 있다.", "다음 것을 저절로 틀지 않는다.", "이어폰이 없으면 큰 소리가 나기 전에 묻는다.", "끊겨도 듣게 미리 받아 둔다."],
      specs: [{ value: "글로도", label: "들은 말" }, { value: "묻고 틂", label: "이어폰이 없을 때" }],
      a11y: ["틀기 버튼은 눌림이 아니라 이름이 바뀐다.", "자리는 \"1분 20초, 전체 2분 40초\"로 읽는다.", "없는 번호는 칸 곁에 쓴다."],
      prompt: "오디오 안내(Audio guide): 번호 누르기, 지금 듣는 것, 틀기와 멈추기, 뒤로 15초, 빠르기, 글로 보기, 화면해설, 다음 것. 상태는 default, invalid, playing, paused, ended, described, transcript-open, no-headphones, not-downloaded, downloading, offline. 글을 함께 준다.",
      source: 'mobile/AudioGuide.tsx',
      Demo: AudioGuideDemo,
    },
    {
      id: "artwork-zoom",
      name: "작품 크게 보기",
      english: "Artwork zoom",
      description: "유리 너머로 안 보이던 것을 본다.",
      behavior: ["손가락으로도 버튼으로도 크게 한다.", "볼 곳을 목록으로 주고 누르면 그 자리로 간다.", "실제로 몇 cm인지 쓴다.", "자리를 옮길 때 움직임을 줄인 사람에게는 바로 바꾼다.", "흐린 그림이면 그렇다고 쓴다."],
      specs: [{ value: "버튼으로도", label: "크게 하기" }, { value: "cm", label: "실제 크기" }],
      a11y: ["볼 곳은 목록이고 설명을 읽는다.", "화살표로 옮기고 더하기와 빼기로 크게 한다.", "얼마나 큰지 알린다."],
      prompt: "작품 크게 보기(Artwork zoom): 그림, 크게와 작게, 볼 곳 목록, 볼 곳의 설명, 실제 크기, 처음으로. 상태는 default, zoomed, spot-selected, max-zoom, image-loading, low-quality, no-image, offline. 실제 크기를 쓴다.",
      source: 'mobile/ArtworkZoom.tsx',
      Demo: ArtworkZoomDemo,
    },
    {
      id: "crowd-times",
      name: "붐비는 때",
      english: "Crowd times",
      description: "줄 서는 시간을 줄인다.",
      behavior: ["덜 붐비는 때를 말로 먼저 쓴다.", "지난 기록인지 지금 잰 것인지 가른다.", "붐빔은 색만이 아니라 \"한산, 보통, 붐빔\"으로 쓴다.", "기록이 모자라면 없다고 쓴다.", "소리와 빛이 적은 조용한 때가 있으면 알린다."],
      specs: [{ value: "말로 먼저", label: "덜 붐비는 때" }, { value: "가름", label: "지난 기록과 지금" }],
      a11y: ["막대는 목록이고 \"오전 10시, 한산\"으로 읽는다.", "고르면 기다리는 때를 알린다."],
      prompt: "붐비는 때(Crowd times): 고른 날, 때마다 얼마나 붐비는지, 지금, 기다리는 때, 덜 붐비는 때, 들어갈 때 고르기. 상태는 default, live, quieter-found, full, closed, no-data, reserved, loading, offline, error. 지난 기록이라고 쓴다.",
      source: 'mobile/CrowdTimes.tsx',
      Demo: CrowdTimesDemo,
    },
    {
      id: "visit-keepsake",
      name: "관람 기록",
      english: "Visit keepsake",
      description: "집에 가서도 이어 본다.",
      behavior: ["담은 것을 본 차례로 보인다.", "느낌은 안 써도 된다.", "나눌 때 무엇이 보이는지 먼저 보인다.", "찍으면 안 되는 작품은 사진 대신 이름을 남긴다.", "몇 개를 봤는지 점수로 만들지 않는다.", "뺀 것은 되돌릴 수 있다."],
      specs: [{ value: "본 차례", label: "담은 작품" }, { value: "미리 보임", label: "나눌 것" }],
      a11y: ["작품마다 버튼 이름에 이름을 넣는다.", "글자 수는 넘을 때 알린다.", "뺀 뒤 되돌리기로 초점을 옮긴다."],
      prompt: "관람 기록(Visit keepsake): 본 날과 곳, 담은 작품, 한 줄 느낌, 다음에 볼 것, 나누기, 빼기와 되돌리기. 상태는 default, writing, saved, removed, sharing, shared, empty, failed, offline, error. 안 써도 된다고 쓴다.",
      source: 'mobile/VisitKeepsake.tsx',
      Demo: VisitKeepsakeDemo,
    },
  ],
} satisfies KitGroup;
