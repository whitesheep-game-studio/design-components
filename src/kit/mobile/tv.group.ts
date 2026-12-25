import type { KitGroup } from '../types';
import { Demo as TitleDetailDemo } from './TitleDetail';
import { Demo as EpisodeListDemo } from './EpisodeList';
import { Demo as WatchListDemo } from './WatchList';
import { Demo as ContinueWatchingDemo } from './ContinueWatching';
import { Demo as ProgramGuideDemo } from './ProgramGuide';
import { Demo as LiveChatDemo } from './LiveChat';
import { Demo as WatchPartyDemo } from './WatchParty';
import { Demo as ViewerProfilesDemo } from './ViewerProfiles';

// 방송·영상: WSDS 1.24.0 명세 예제.
export default {
  platform: 'mobile',
  group: '방송·영상',
  order: 78,
  items: [
    {
      id: "title-detail",
      name: "작품 보기",
      english: "Title detail",
      description: "이야기를 미리 알지 않고 고른다.",
      behavior: ["보던 것이면 이어 보기를 먼저 둔다.", "등급은 숫자와 까닭을 함께 쓴다.", "줄거리는 앞부분만 쓰고 뒷이야기는 눌러야 보인다.", "자막과 화면해설이 있는지 쓴다.", "돈을 더 내야 하면 보기 버튼에 값을 쓴다.", "저절로 소리 나는 미리 보기를 틀지 않는다."],
      specs: [{ value: "까닭까지", label: "등급" }, { value: "눌러야", label: "뒷이야기" }],
      a11y: ["등급은 글로 읽는다.", "뒷이야기는 펼침 상태를 알린다.", "버튼 이름에 제목을 넣는다."],
      prompt: "작품 보기(Title detail): 제목, 등급과 까닭, 길이나 회차 수, 줄거리, 자막과 소리, 볼 수 있는 곳, 보기, 담기. 상태는 default, in-progress, not-included, leaving-soon, not-yet, age-blocked, saved, loading, offline, error. 등급의 까닭을 쓴다.",
      source: 'mobile/TitleDetail.tsx',
      Demo: TitleDetailDemo,
    },
    {
      id: "episode-list",
      name: "회차 고르기",
      english: "Episode list",
      description: "본 데를 헤매지 않는다.",
      behavior: ["다음에 볼 회를 맨 위에 한 번 더 보인다.", "안 본 회의 줄거리와 그림은 가릴 수 있다.", "봤어요는 직접 바꿀 수 있고 되돌릴 수 있다.", "안 나온 회는 날과 때를 쓴다.", "끊기면 받아 둔 회만 볼 수 있다고 쓴다."],
      specs: [{ value: "맨 위", label: "다음 볼 회" }, { value: "가릴 수 있음", label: "안 본 줄거리" }],
      a11y: ["회마다 \"3회, 12분 남음\"으로 읽는다.", "시즌이 바뀌면 회 수를 알린다.", "버튼 이름에 회를 넣는다."],
      prompt: "회차 고르기(Episode list): 시즌 고르기, 회차마다 이름·길이·본 데, 다음 볼 것, 봤어요 바꾸기, 받아 두기, 새로 나오는 날. 상태는 default, next-up, watched, partly-watched, coming, downloading, downloaded, download-failed, loading, offline, error. 다음 볼 회를 먼저 둔다.",
      source: 'mobile/EpisodeList.tsx',
      Demo: EpisodeListDemo,
    },
    {
      id: "watch-list",
      name: "볼 것 목록",
      english: "Watch list",
      description: "담아 두고 잊지 않는다.",
      behavior: ["곧 내려가는 것을 먼저 보이고 날을 쓴다.", "오늘 볼 수 있는 때로 거른다.", "골라 줘요는 담은 것 안에서만 고르고 까닭을 쓴다.", "빼면 바로 되돌릴 수 있다.", "오래 안 봤다고 나무라지 않는다."],
      specs: [{ value: "먼저", label: "곧 내려가는 것" }, { value: "담은 것에서", label: "골라 줘요" }],
      a11y: ["거르면 남은 수를 알린다.", "버튼 이름에 제목을 넣는다.", "뺀 뒤 되돌리기로 초점을 옮긴다."],
      prompt: "볼 것 목록(Watch list): 담은 것, 걸리는 때, 곧 내려감, 볼 수 있는 곳, 거르기, 빼기와 되돌리기, 골라 줘요. 상태는 default, leaving-soon, filtered, no-match, removed, picked, empty, loading, offline, error. 내려가는 날을 쓴다.",
      source: 'mobile/WatchList.tsx',
      Demo: WatchListDemo,
    },
    {
      id: "continue-watching",
      name: "이어 보기",
      english: "Continue watching",
      description: "어느 기기에서든 끊기지 않는다.",
      behavior: ["남은 때를 분으로 쓴다.", "두 기기의 자리가 다르면 어디서부터인지 묻는다.", "끝나는 글만 남았으면 다음 회를 권한다.", "목록에서 빼도 본 기록이 지워지는지 쓴다.", "오래전에 봤으면 앞 이야기를 권하되 억지로 틀지 않는다."],
      specs: [{ value: "분으로", label: "남은 때" }, { value: "물어봄", label: "자리가 다를 때" }],
      a11y: ["막대는 \"24분 남음\"으로 읽는다.", "빼면 되돌리기를 알린다.", "옆으로 미는 줄은 버튼으로도 넘긴다."],
      prompt: "이어 보기(Continue watching): 보던 것마다 남은 때와 막대, 어디서 봤는지, 이어 보기, 처음부터, 목록에서 빼기, 앞 이야기. 상태는 default, other-device, almost-done, position-conflict, removed, empty, loading, offline, error. 남은 때를 쓴다.",
      source: 'mobile/ContinueWatching.tsx',
      Demo: ContinueWatchingDemo,
    },
    {
      id: "program-guide",
      name: "편성표",
      english: "Program guide",
      description: "볼 때를 놓치지 않는다.",
      behavior: ["지금 하는 것을 먼저 보이고 언제 끝나는지 쓴다.", "칸이 좁으면 이름을 자르지 않고 채널마다 목록으로 바꾼다.", "늦어진 방송은 전 때와 새 때를 함께 쓴다.", "새벽 방송은 어느 날 것인지 쓴다.", "알림은 몇 분 전인지 고른다."],
      specs: [{ value: "먼저", label: "지금 하는 것" }, { value: "목록으로", label: "좁은 화면" }],
      a11y: ["칸은 \"한빛 채널, 오후 8시부터 9시, 저녁 소식\"으로 읽는다.", "화살표로 옮긴다.", "좁은 화면은 목록이다."],
      prompt: "편성표(Program guide): 채널 줄과 시간 칸, 지금 선, 고른 방송 설명, 알림, 날 고르기, 지금으로 가기. 상태는 default, now, selected, reminder-set, delayed, canceled, no-data, loading, offline, error. 언제 끝나는지 쓴다.",
      source: 'mobile/ProgramGuide.tsx',
      Demo: ProgramGuideDemo,
    },
    {
      id: "live-chat",
      name: "방송 대화",
      english: "Live chat",
      description: "빨라도 읽을 수 있고 나쁜 말은 막는다.",
      behavior: ["위로 올리면 멈추고 새 말의 수를 보인다.", "느리게 하기 때는 몇 초 뒤에 쓸 수 있는지 쓴다.", "못 보낸 말은 남기고 다시 보낼 수 있다.", "가린 말은 가렸다고 쓰고 누가 볼 수 있는지 쓴다.", "돈을 낸 말도 크기를 키워 다른 말을 덮지 않는다."],
      specs: [{ value: "위로 올리면", label: "멈춤" }, { value: "수만", label: "새 말 알림" }],
      a11y: ["새 말은 하나씩 읽지 않고 멈췄을 때 수만 알린다.", "버튼 이름에 말한 사람을 넣는다.", "대화를 끌 수 있다."],
      prompt: "방송 대화(Live chat): 말 목록, 멈추고 읽기, 새 말 수, 고정한 말, 쓰기 칸, 느리게 하기, 가리기와 알리기. 상태는 default, paused, new-messages, slow-mode, muted, sending, failed, hidden, ended, reconnecting, offline. 멈추고 읽게 한다.",
      source: 'mobile/LiveChat.tsx',
      Demo: LiveChatDemo,
    },
    {
      id: "watch-party",
      name: "함께 보기",
      english: "Watch party",
      description: "셋을 세고 누르지 않는다.",
      behavior: ["누가 멈췄는지 이름을 쓴다.", "뒤처지면 얼마나인지 쓰고 맞출지 묻는다.", "볼 수 없는 사람은 시작하기 전에 알리고 까닭을 쓴다.", "누가 멈추고 넘길 수 있는지 정한다.", "카메라와 마이크는 처음에 꺼 둔다."],
      specs: [{ value: "이름으로", label: "누가 멈췄는지" }, { value: "꺼 둠", label: "카메라와 마이크" }],
      a11y: ["멈춤과 이어짐은 누가 했는지 알린다.", "반응은 하나씩 읽지 않는다.", "준비 상태는 글로 쓴다."],
      prompt: "함께 보기(Watch party): 함께 볼 사람과 준비, 초대, 같은 자리, 누가 멈췄는지, 맞추기, 반응, 나가기. 상태는 waiting, ready, playing, paused-by-someone, behind, no-access, host-left, ended, offline. 누가 멈췄는지 쓴다.",
      source: 'mobile/WatchParty.tsx',
      Demo: WatchPartyDemo,
    },
    {
      id: "viewer-profiles",
      name: "보는 사람 고르기",
      english: "Viewer profiles",
      description: "아이에게 맞지 않는 것이 나오지 않는다.",
      behavior: ["아이 화면에서 어른 화면으로 갈 때만 번호를 묻는다.", "틀리면 몇 번 남았는지 쓴다.", "등급을 바꾸면 무엇이 안 보이게 되는지 쓴다.", "지우면 사라지는 것을 쓰고 한 번 더 묻는다.", "얼굴 사진을 꼭 넣게 하지 않는다."],
      specs: [{ value: "나갈 때만", label: "번호" }, { value: "저마다", label: "등급과 기록" }],
      a11y: ["사람마다 이름과 등급을 읽는다.", "번호 칸은 가려 읽는다.", "틀리면 칸으로 초점을 돌린다."],
      prompt: "보는 사람 고르기(Viewer profiles): 보는 사람 고르기, 저마다 볼 수 있는 등급, 잠금 번호, 바꾸기, 더하기, 본 기록 나눔. 상태는 default, locked, wrong-pin, editing, adding, limit, deleting, saving, failed, offline. 아이 화면에서 나갈 때 묻는다.",
      source: 'mobile/ViewerProfiles.tsx',
      Demo: ViewerProfilesDemo,
    },
  ],
} satisfies KitGroup;
