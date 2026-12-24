import type { KitGroup } from '../types';
import { Demo as PhotoTimelineDemo } from './PhotoTimeline';
import { Demo as PhotoSearchDemo } from './PhotoSearch';
import { Demo as SimilarPhotosDemo } from './SimilarPhotos';
import { Demo as PeopleAlbumDemo } from './PeopleAlbum';
import { Demo as SharedAlbumDemo } from './SharedAlbum';
import { Demo as PhotoAdjustDemo } from './PhotoAdjust';
import { Demo as PhotoPrintDemo } from './PhotoPrint';
import { Demo as PhotoShareCheckDemo } from './PhotoShareCheck';

// 사진·앨범: WSDS 1.21.0 명세 예제.
export default {
  platform: 'mobile',
  group: '사진·앨범',
  order: 70,
  items: [
    {
      id: "photo-timeline",
      name: "날짜별 사진",
      english: "Photo timeline",
      description: "찾는 때의 사진으로 바로 간다.",
      behavior: ["날마다 묶고 며칠과 어디인지 쓴다.", "달을 고르면 그달로 건너뛴다.", "고르는 동안에는 눌러도 열리지 않는다.", "지우기 버튼에 수를 쓰고 되돌릴 수 있다.", "기기에만 있는 것과 올린 것을 가른다."],
      specs: [{ value: "달", label: "건너뛰기" }, { value: "버튼에 수", label: "지우기" }],
      a11y: ["사진마다 때와 곳을 읽는다.", "고름은 테두리와 체크로 함께 보인다.", "화살표 키로 옮긴다."],
      prompt: "날짜별 사진(Photo timeline): 달 고르기, 날마다 사진, 고른 수, 모두 고르기, 나누기, 지우기, 되돌리기. 상태는 default, selecting, some-selected, deleted, undone, loading, empty, offline, error. 지우는 수를 버튼에 쓴다.",
      source: 'mobile/PhotoTimeline.tsx',
      Demo: PhotoTimelineDemo,
    },
    {
      id: "photo-search",
      name: "사진 찾기",
      english: "Photo search",
      description: "기억나는 것 하나로 사진을 찾는다.",
      behavior: ["왜 나왔는지 사진마다 쓴다.", "고른 거르기는 하나씩 뺄 수 있다.", "못 찾으면 무엇을 빼면 되는지 쓴다.", "찾기는 기기 안에서만 한다고 쓴다.", "아직 살피는 중이면 몇 장이 남았는지 쓴다."],
      specs: [{ value: "사진마다", label: "나온 까닭" }, { value: "기기 안", label: "찾는 곳" }],
      a11y: ["찾은 수를 알린다.", "사진마다 왜 나왔는지 읽는다.", "거르기 빼기 이름에 무엇인지 넣는다."],
      prompt: "사진 찾기(Photo search): 찾는 말, 사람·곳·때·물건 거르기, 찾은 수, 왜 나왔는지, 못 찾았을 때 할 일. 상태는 default, searching, results, no-match, indexing, loading, offline, error. 왜 나왔는지 쓴다.",
      source: 'mobile/PhotoSearch.tsx',
      Demo: PhotoSearchDemo,
    },
    {
      id: "similar-photos",
      name: "비슷한 사진 정리",
      english: "Similar photos",
      description: "거의 같은 사진을 줄인다.",
      behavior: ["남길 것을 고르게 하고 지울 것을 고르게 하지 않는다.", "앱이 먼저 고르면 까닭을 쓴다.", "묶음마다 모두 남길 수 있다.", "지울 수와 줄어드는 크기를 버튼에 쓴다.", "지운 것은 30일 동안 되돌릴 수 있다고 쓴다."],
      specs: [{ value: "남길 것", label: "고르는 것" }, { value: "30일", label: "되돌리기" }],
      a11y: ["남김과 지움은 글과 그림으로 쓴다.", "사진마다 때와 다른 점을 읽는다.", "지운 뒤 제목으로 초점을 옮긴다."],
      prompt: "비슷한 사진 정리(Similar photos): 묶음 수와 줄어드는 크기, 묶음마다 사진, 남길 것, 까닭, 모두 남기기, 지우기, 되돌리기. 상태는 default, picked, keep-all, confirming, deleted, undone, all-done, loading, empty, error. 까닭을 쓴다.",
      source: 'mobile/SimilarPhotos.tsx',
      Demo: SimilarPhotosDemo,
    },
    {
      id: "people-album",
      name: "사람별 앨범",
      english: "People album",
      description: "보고 싶은 사람의 사진을 모은다.",
      behavior: ["처음에는 꺼져 있고, 얼굴은 기기 안에서만 살핀다고 켜기 전에 쓴다.", "헷갈리면 묻고 저절로 합치지 않는다.", "이름은 직접 붙인다.", "끄면 묶은 것이 지워지고 사진은 남는다고 쓴다."],
      specs: [{ value: "꺼짐", label: "처음" }, { value: "묻고", label: "합치기" }],
      a11y: ["사람마다 이름과 수를 읽는다.", "이름이 없으면 \"이름 없는 사람\"이라고 읽는다.", "합친 뒤 되돌릴 수 있다."],
      prompt: "사람별 앨범(People album): 꺼짐과 켜기, 사람마다 사진 수, 이름 붙이기, 같은 사람인가요, 아니에요, 빼기, 모두 지우고 끄기. 상태는 off, on, scanning, asking, merged, undone, naming, removing, turned-off, loading, empty, error. 켜기 전에 어디서 살피는지 쓴다.",
      source: 'mobile/PeopleAlbum.tsx',
      Demo: PeopleAlbumDemo,
    },
    {
      id: "shared-album",
      name: "함께 보는 앨범",
      english: "Shared album",
      description: "보는 사람을 알고 마음 놓고 나눈다.",
      behavior: ["누가 볼 수 있는지 맨 위에 쓴다.", "링크가 켜져 있으면 아는 사람은 누구나 본다고 쓴다.", "남의 사진은 뺄 수 없다.", "못 올린 것은 그것만 다시 올린다.", "나가면 내 사진이 어떻게 되는지 먼저 쓴다."],
      specs: [{ value: "맨 위", label: "보는 사람" }, { value: "그것만 다시", label: "못 올린 것" }],
      a11y: ["사진마다 누가 올렸는지 읽는다.", "올라가는 수를 알린다.", "끄기와 나가기는 묻는다."],
      prompt: "함께 보는 앨범(Shared album): 보는 사람과 올리는 사람, 링크 상태, 사진마다 누가 올렸는지, 올리기, 내 것 빼기, 나가기. 상태는 default, link-on, link-off, uploading, upload-failed, removed, undone, leaving, left, empty, loading, offline, error. 누가 보는지 맨 위에 쓴다.",
      source: 'mobile/SharedAlbum.tsx',
      Demo: SharedAlbumDemo,
    },
    {
      id: "photo-adjust",
      name: "사진 다듬기",
      english: "Photo adjust",
      description: "원본을 잃지 않고 고친다.",
      behavior: ["움직이는 대로 사진이 바뀌고 수도 함께 쓴다.", "원본은 늘 남고 언제든 돌아갈 수 있다.", "누르고 있는 동안이 아니라 눌러서 앞뒤를 바꿔 본다.", "저장하기 전에 나가면 묻는다.", "얼굴을 몰래 고치지 않는다."],
      specs: [{ value: "늘 남음", label: "원본" }, { value: "화살표 키", label: "움직이기" }],
      a11y: ["슬라이더는 이름과 값을 읽고 화살표 키로 움직인다.", "자르기는 비율 버튼으로도 된다."],
      prompt: "사진 다듬기(Photo adjust): 사진, 밝기·대비·따뜻함, 자르기 비율, 돌리기, 앞뒤 보기, 원본으로, 저장하기. 상태는 default, changed, comparing, cropping, saving, saved, failed, blocked. 원본이 남는다고 쓴다.",
      source: 'mobile/PhotoAdjust.tsx',
      Demo: PhotoAdjustDemo,
    },
    {
      id: "photo-print",
      name: "사진 뽑기",
      english: "Photo print order",
      description: "뽑고 나서 실망하지 않는다.",
      behavior: ["크기를 고르면 선명할지 바로 쓴다.", "흐릿해도 막지 않고 맞는 크기를 함께 쓴다.", "잘리는 곳을 그림에 보이고 옮길 수 있다.", "장수는 바로 쓸 수 있다.", "보내는 값까지 더해 쓴다."],
      specs: [{ value: "125~300", label: "1인치에 드는 점" }, { value: "더해서", label: "보내는 값" }],
      a11y: ["크기와 장수 이름에 사진을 넣는다.", "선명한지는 글로 쓴다.", "더한 값을 알린다."],
      prompt: "사진 뽑기(Photo print order): 사진마다 크기와 장수, 흐릿할 수 있어요, 잘리는 곳, 더한 값과 보내는 값, 주문 확인. 상태는 default, low-resolution, cropped, invalid, empty, ordering, ordered, failed, loading, offline. 맞는 크기를 함께 쓴다.",
      source: 'mobile/PhotoPrint.tsx',
      Demo: PhotoPrintDemo,
    },
    {
      id: "photo-share-check",
      name: "보내기 전에",
      english: "Photo share check",
      description: "모르고 집 주소를 보내지 않는다.",
      behavior: ["위치는 처음부터 빼 두고 넣을지 고르게 한다.", "찾은 것마다 무엇이고 어디인지 쓰고 가릴 수 있다.", "못 찾았어도 없다고 하지 않고 직접 보라고 쓴다.", "가려도 원본은 그대로다.", "살피는 일은 기기 안에서 한다."],
      specs: [{ value: "빼 둠", label: "위치" }, { value: "기기 안", label: "살피는 곳" }],
      a11y: ["찾은 수를 알린다.", "가리기 이름에 무엇인지 넣는다.", "사진을 못 봐도 찾은 것을 글로 읽는다."],
      prompt: "보내기 전에(Photo share check): 받는 사람, 위치 빼기, 보이는 얼굴, 뒤에 보이는 글, 가리기, 살핀 뒤 보내기. 상태는 default, has-location, found-text, hidden, nothing-found, scanning, sending, sent, failed, blocked, offline. 직접 보라고 함께 쓴다.",
      source: 'mobile/PhotoShareCheck.tsx',
      Demo: PhotoShareCheckDemo,
    },
  ],
} satisfies KitGroup;
