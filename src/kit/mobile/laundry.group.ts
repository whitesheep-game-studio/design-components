import type { KitGroup } from '../types';
import { Demo as LaundrySorterDemo } from './LaundrySorter';
import { Demo as StainGuideDemo } from './StainGuide';
import { Demo as WashCourseDemo } from './WashCourse';
import { Demo as WasherStatusDemo } from './WasherStatus';
import { Demo as WashTimerDemo } from './WashTimer';
import { Demo as CleanerDropoffDemo } from './CleanerDropoff';
import { Demo as GarmentPickupDemo } from './GarmentPickup';
import { Demo as GarmentClaimDemo } from './GarmentClaim';

// 세탁: WSDS 1.25.0 명세 예제.
export default {
  platform: 'mobile',
  group: '세탁',
  order: 81,
  items: [
    {
      id: "laundry-sorter",
      name: "빨래 나누기",
      english: "Laundry sorter",
      description: "물이 들거나 줄어드는 일을 막는다.",
      behavior: ["묶은 까닭을 쓴다.", "처음 빠는 진한 옷처럼 물이 들 것은 따로 둔다.", "표시를 모르는 옷은 짐작하지 않고 표시를 보라고 한다.", "옮기면 무엇이 걱정인지 쓰고 막지는 않는다.", "가득 차면 나누라고 한다."],
      specs: [{ value: "까닭까지", label: "묶음" }, { value: "짐작하지 않음", label: "모르는 표시" }],
      a11y: ["묶음마다 제목과 수가 있다.", "옮기기는 끌지 않고 고르기로 한다.", "옮긴 뒤 어디로 갔는지 알린다."],
      prompt: "빨래 나누기(Laundry sorter): 넣을 옷, 묶음과 까닭, 따로 빨 것, 옮기기, 주머니 살피기, 이 묶음 빨기. 상태는 default, conflict, moved, unknown-label, too-full, checked, empty. 묶은 까닭을 쓴다.",
      source: 'mobile/LaundrySorter.tsx',
      Demo: LaundrySorterDemo,
    },
    {
      id: "stain-guide",
      name: "얼룩 지우기",
      english: "Stain guide",
      description: "잘못 문질러 얼룩이 굳는 일을 막는다.",
      behavior: ["하지 말 것을 맨 먼저 쓴다.", "묻은 것과 옷감을 모두 골라야 답을 보인다.", "안 보이는 곳에 먼저 해 보라고 쓴다.", "두 가지 세제를 섞지 말라고 쓴다.", "모르면 세탁소에 맡기라고 하고 지워진다고 약속하지 않는다."],
      specs: [{ value: "맨 먼저", label: "하지 말 것" }, { value: "안 보이는 곳", label: "먼저 해 볼 자리" }],
      a11y: ["차례는 순서 있는 목록이다.", "답이 나오면 제목을 알린다.", "하지 말 것은 그림과 글로 쓴다."],
      prompt: "얼룩 지우기(Stain guide): 묻은 것, 옷감, 언제 묻었는지, 먼저 하지 말 것, 하는 차례, 안 지워질 때. 상태는 default, incomplete, fresh, old, delicate, not-found, not-gone, offline. 하지 말 것을 먼저 쓴다.",
      source: 'mobile/StainGuide.tsx',
      Demo: StainGuideDemo,
    },
    {
      id: "wash-course",
      name: "세탁 코스 고르기",
      english: "Wash course",
      description: "이름만 보고 잘못 고르지 않는다.",
      behavior: ["이름보다 맞는 옷을 먼저 쓴다.", "지금 시작하면 몇 시에 끝나는지 쓴다.", "더하기를 켜면 때와 값이 얼마나 느는지 쓴다.", "넣은 옷과 맞지 않으면 시작하기 전에 알린다.", "끝날 때를 정하면 시작하는 때를 셈해 준다."],
      specs: [{ value: "먼저", label: "맞는 옷" }, { value: "몇 시에", label: "끝나는 때" }],
      a11y: ["코스는 라디오이고 온도와 때를 함께 읽는다.", "끝나는 때가 바뀌면 한 번 알린다."],
      prompt: "세탁 코스 고르기(Wash course): 코스마다 맞는 옷·물 온도·때·쓰는 물과 전기, 더하기, 끝나는 때, 시작하기. 상태는 default, selected, not-suitable, extra-added, delayed-start, starting, started, failed, offline. 끝나는 때를 쓴다.",
      source: 'mobile/WashCourse.tsx',
      Demo: WashCourseDemo,
    },
    {
      id: "washer-status",
      name: "빈 세탁기 보기",
      english: "Washer status",
      description: "무거운 짐을 들고 헛걸음하지 않는다.",
      behavior: ["빈 수를 먼저 쓴다.", "언제 받은 정보인지 쓴다.", "다 돌았는데 안 꺼낸 것은 비었다고 쓰지 않는다.", "맡아 두기는 몇 분까지인지 쓰고 끝나면 알린다.", "크기는 이불이 들어가는지처럼 쓴다."],
      specs: [{ value: "따로", label: "다 돌았지만 안 꺼낸 것" }, { value: "몇 분까지", label: "맡아 두기" }],
      a11y: ["기계는 목록이고 \"3번 세탁기, 12분 남음\"으로 읽는다.", "상태는 그림과 글로 쓴다."],
      prompt: "빈 세탁기 보기(Washer status): 빈 수, 세탁기와 건조기, 기계마다 크기·값·남은 때, 맡아 두기, 비면 알림, 고장. 상태는 default, all-busy, held, hold-ended, finished-not-emptied, broken, reminder-on, old-data, loading, offline, error. 언제 받은 것인지 쓴다.",
      source: 'mobile/WasherStatus.tsx',
      Demo: WasherStatusDemo,
    },
    {
      id: "wash-timer",
      name: "내 빨래 보기",
      english: "Wash timer",
      description: "젖은 채로 두거나 남을 기다리게 하지 않는다.",
      behavior: ["끝나는 때를 크게 쓰고 남은 때를 함께 쓴다.", "때가 늘면 까닭을 쓴다.", "멈추면 할 수 있는 것부터 쓴다.", "신호가 없으면 끝났다고 하지 않는다.", "다 된 뒤 오래 두면 기다리는 사람이 있다고 알리되 나무라지 않는다."],
      specs: [{ value: "크게", label: "끝나는 때" }, { value: "끝남과 멈춤만", label: "알림" }],
      a11y: ["막대는 \"헹구는 중, 18분 남음\"으로 읽는다.", "끝남과 멈춤만 알린다."],
      prompt: "내 빨래 보기(Wash timer): 끝나는 때, 지금 하는 일, 어느 기계, 문 여는 때, 꺼냈어요, 건조기로, 멈춤과 까닭. 상태는 running, almost-done, done, waiting-long, paused, stopped-error, emptied, no-signal, offline. 까닭을 쓴다.",
      source: 'mobile/WashTimer.tsx',
      Demo: WashTimerDemo,
    },
    {
      id: "cleaner-dropoff",
      name: "세탁소 맡기기",
      english: "Cleaner drop-off",
      description: "찾을 때 다투지 않는다.",
      behavior: ["맡기기 전에 이미 있는 흠을 적고 사진을 붙인다.", "옷마다 값과 찾는 날을 쓴다.", "산 값과 산 날은 나중에 물어 줄 돈을 셈할 때 쓴다고 알리고 몰라도 맡길 수 있다.", "상할 수 있는 옷은 먼저 알리고 맡길지 다시 묻는다.", "가게가 받았다고 한 뒤에 인수증을 준다."],
      specs: [{ value: "맡기기 전", label: "이미 있는 흠" }, { value: "받은 뒤", label: "인수증" }],
      a11y: ["옷마다 이름이 있는 묶음이다.", "틀린 칸으로 초점을 옮긴다.", "인수증이 나오면 제목을 알린다."],
      prompt: "세탁소 맡기기(Cleaner drop-off): 옷마다 종류·이미 있는 흠·산 값과 날, 값, 찾는 날, 함께 확인, 인수증. 상태는 default, invalid, flaw-noted, risk-noted, confirming, received, failed, offline. 흠을 함께 적는다.",
      source: 'mobile/CleanerDropoff.tsx',
      Demo: CleanerDropoffDemo,
    },
    {
      id: "garment-pickup",
      name: "맡긴 옷 찾기",
      english: "Garment pickup",
      description: "잊거나 하나를 빠뜨리지 않는다.",
      behavior: ["다 된 것과 아직인 것을 나눠 센다.", "늦어지면 새 날과 까닭을 쓴다.", "언제까지 맡아 주는지 쓴다.", "받았다고 하기 전에 하나씩 살피게 한다.", "이상하면 그 자리에서 알리게 한다."],
      specs: [{ value: "나눠 셈", label: "다 된 것과 아직" }, { value: "하나씩", label: "살피고 받기" }],
      a11y: ["옷마다 \"겨울 코트, 다 됐어요, 12번 자리\"로 읽는다.", "살필 것은 체크 묶음이다."],
      prompt: "맡긴 옷 찾기(Garment pickup): 다 된 수, 옷마다 상태와 걸린 자리, 늦어짐, 보관하는 날, 찾으며 살피기, 받았어요, 배달. 상태는 default, some-ready, delayed, all-ready, kept-long, checking, picked-up, problem, loading, empty, offline, error. 살핀 뒤에 받았다고 한다.",
      source: 'mobile/GarmentPickup.tsx',
      Demo: GarmentPickupDemo,
    },
    {
      id: "garment-claim",
      name: "옷이 상했을 때",
      english: "Garment claim",
      description: "감정싸움 없이 차례대로 푼다.",
      behavior: ["있는 그대로 적고 누구 잘못인지 정하지 않는다.", "산 값과 쓴 기간으로 어떻게 셈하는지 보이고 어림이라고 쓴다.", "영수증이 없을 때의 길을 쓴다.", "언제까지 말해야 하는지 쓴다.", "뜻이 다르면 상담하는 곳을 알린다.", "옷을 버리지 말라고 쓴다."],
      specs: [{ value: "어림", label: "물어 줄 돈" }, { value: "적지 않음", label: "누구 잘못" }],
      a11y: ["달라진 것은 체크 묶음이다.", "셈은 표로 읽는다.", "보낸 뒤 제목으로 초점을 옮긴다."],
      prompt: "옷이 상했을 때(Garment claim): 어느 옷, 무엇이 달라졌는지, 사진, 산 값과 날, 어림 셈, 가게 답, 다음 길. 상태는 default, invalid, estimate, no-receipt, sending, sent, answered, disagreed, too-late, failed, offline. 어떻게 셈했는지 보인다.",
      source: 'mobile/GarmentClaim.tsx',
      Demo: GarmentClaimDemo,
    },
  ],
} satisfies KitGroup;
