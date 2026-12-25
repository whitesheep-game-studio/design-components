import type { KitGroup } from '../types';
import { Demo as CustomerRecordDemo } from './CustomerRecord';
import { Demo as ContactLogDemo } from './ContactLog';
import { Demo as CustomerMergeDemo } from './CustomerMerge';
import { Demo as CustomerSegmentDemo } from './CustomerSegment';
import { Demo as ContactConsentDemo } from './ContactConsent';
import { Demo as PromiseListDemo } from './PromiseList';
import { Demo as CustomerHandoverDemo } from './CustomerHandover';
import { Demo as RenewalWatchDemo } from './RenewalWatch';

// 고객 관리: WSDS 1.26.0 명세 예제.
export default {
  platform: 'mobile',
  group: '고객 관리',
  order: 84,
  items: [
    {
      id: "customer-record",
      name: "고객 한눈에 보기",
      english: "Customer record",
      description: "전화를 받자마자 누구이고 무엇을 하던 중인지 안다.",
      behavior: ["다음 할 일을 맨 위에 쓴다.", "없으면 정하라고 한다.", "오래 연락하지 않았으면 며칠인지만 쓰고 까닭을 짐작하지 않는다.", "볼 수 없는 칸은 지우지 않고 볼 수 없다고 쓴다.", "전화번호는 뒤를 가리고 눌러야 다 보인다.", "본 일은 기록에 남는다고 알린다."],
      specs: [{ value: "맨 위", label: "다음 할 일" }, { value: "뒤를 가림", label: "전화번호" }],
      a11y: ["고객 이름이 제목이다.", "전화와 메일 버튼 이름에 누구인지 넣는다.", "가린 번호는 가렸다고 읽는다."],
      prompt: "고객 한눈에 보기(Customer record): 고객 이름과 맡은 사람, 다음 할 일, 연락처, 열린 일, 최근 일, 못 보는 칸. 상태는 default, no-next, no-permission, not-in-charge, new-customer, loading, offline, error. 못 보는 칸은 못 본다고 쓴다.",
      source: 'mobile/CustomerRecord.tsx',
      Demo: CustomerRecordDemo,
    },
    {
      id: "contact-log",
      name: "연락 기록",
      english: "Contact log",
      description: "다음 사람이 이어서 할 수 있다.",
      behavior: ["나눈 말과 다음 할 일을 따로 적는다.", "다음 할 일이 없으면 없다고 고르게 한다.", "고친 글은 고쳤다고 쓰고 전 글을 볼 수 있다.", "고객의 병이나 종교처럼 일에 필요 없는 말은 적지 말라고 알린다.", "저장하지 못하면 적은 글을 남긴다."],
      specs: [{ value: "따로", label: "나눈 말과 다음 할 일" }, { value: "고쳤다고 씀", label: "고친 기록" }],
      a11y: ["기록은 최근부터인 차례 목록이고 때는 time 요소이다.", "저장하면 새 기록의 제목을 알린다."],
      prompt: "연락 기록(Contact log): 길(전화·메일·만남), 나눈 말, 다음 할 일과 날, 적은 사람, 지난 기록, 고치기. 상태는 default, writing, invalid, saving, saved, edited, filtered, empty, failed, offline. 다음 할 일을 함께 적는다.",
      source: 'mobile/ContactLog.tsx',
      Demo: ContactLogDemo,
    },
    {
      id: "customer-merge",
      name: "겹친 고객 합치기",
      english: "Customer merge",
      description: "한 고객에게 두 번 전화하지 않는다.",
      behavior: ["다른 칸만 고르게 하고 같은 칸은 접어 둔다.", "왜 같은 고객으로 봤는지 쓴다.", "저절로 합치지 않는다.", "기록과 거래는 둘 다 옮겨 간다고 쓴다.", "연락 동의는 더 좁은 쪽을 남긴다.", "합친 뒤 언제까지 되돌릴 수 있는지 쓴다."],
      specs: [{ value: "다른 칸만", label: "고르기" }, { value: "더 좁은 쪽", label: "남는 동의" }],
      a11y: ["칸마다 라디오 묶음이고 어느 쪽 값인지 함께 읽는다.", "합친 뒤 되돌리기 버튼으로 초점을 옮긴다."],
      prompt: "겹친 고객 합치기(Customer merge): 두 고객 나란히, 같은 칸과 다른 칸, 남길 것 고르기, 함께 옮겨 갈 것, 합치기, 되돌리기. 상태는 default, choosing, not-same, conflict, confirming, merged, undone, failed, offline. 좁은 쪽 동의를 남긴다.",
      source: 'mobile/CustomerMerge.tsx',
      Demo: CustomerMergeDemo,
    },
    {
      id: "customer-segment",
      name: "고객 묶음 만들기",
      english: "Customer segment",
      description: "엉뚱한 사람에게 보내지 않는다.",
      behavior: ["조건을 말로 읽을 수 있게 쓴다.", "바꿀 때마다 몇 명인지 다시 센다.", "동의하지 않은 사람은 빠지고 몇 명이 왜 빠졌는지 쓴다.", "아무도 없으면 어느 조건 때문인지 쓴다.", "나이·병·지역 같은 조건으로 불리하게 가르지 않게 알린다."],
      specs: [{ value: "바꿀 때마다", label: "다시 세기" }, { value: "까닭까지", label: "빠지는 사람" }],
      a11y: ["조건마다 이름이 있는 묶음이다.", "수가 바뀌면 멈춘 뒤 한 번 알린다."],
      prompt: "고객 묶음 만들기(Customer segment): 조건 줄, 모두와 하나라도, 맞는 수, 빠지는 사람과 까닭, 몇 명 미리 보기, 저장. 상태는 default, counting, none, excluded, too-wide, saving, saved, offline, error. 빠진 까닭을 쓴다.",
      source: 'mobile/CustomerSegment.tsx',
      Demo: CustomerSegmentDemo,
    },
    {
      id: "contact-consent",
      name: "연락 동의",
      english: "Contact consent",
      description: "싫다는 사람에게 보내지 않는다.",
      behavior: ["길마다 따로 쓴다.", "광고와 꼭 필요한 안내를 가른다.", "언제 어디서 받았는지 쓴다.", "직원이 대신 켤 때는 어떻게 받았는지 적어야 한다.", "그만 받기는 묻지 않고 바로 된다.", "모르면 동의하지 않은 것으로 본다.", "다시 물을 때는 앱이 넘긴다."],
      specs: [{ value: "길마다", label: "따로 받는 동의" }, { value: "바로", label: "그만 받기" }],
      a11y: ["길마다 스위치이고 언제 받았는지 함께 읽는다.", "그만 받은 뒤 바뀐 것을 알린다."],
      prompt: "연락 동의(Contact consent): 문자·메일·전화마다 동의, 받은 날과 길, 광고와 안내, 그만 받기, 다시 물을 날, 기록. 상태는 default, none, partly, withdrawn, recheck-due, saving, saved, failed, offline. 그만 받기를 바로 한다.",
      source: 'mobile/ContactConsent.tsx',
      Demo: ContactConsentDemo,
    },
    {
      id: "promise-list",
      name: "고객에게 한 약속",
      english: "Promise list",
      description: "한 말을 잊지 않는다.",
      behavior: ["늦은 것을 먼저 쓴다.", "날을 바꾸면 고객에게 알렸는지 묻는다.", "알리지 않았으면 그렇다고 남긴다.", "다른 사람에게 넘긴 약속은 받은 사람이 받아야 넘어간다.", "누가 많이 늦었는지 줄 세우지 않는다."],
      specs: [{ value: "먼저", label: "늦은 약속" }, { value: "알렸는지 물음", label: "날 바꾸기" }],
      a11y: ["늦은 것은 색과 말로 쓴다.", "했어요를 누르면 되돌리기로 초점을 옮긴다."],
      prompt: "고객에게 한 약속(Promise list): 늦은 것·오늘·앞으로, 약속과 고객, 맡은 사람, 했어요, 날 바꾸기, 알릴 말. 상태는 default, overdue, done, rescheduling, told, all-done, offline, failed. 바꾼 날을 고객에게 알리게 한다.",
      source: 'mobile/PromiseList.tsx',
      Demo: PromiseListDemo,
    },
    {
      id: "customer-handover",
      name: "담당 넘기기",
      english: "Customer handover",
      description: "고객이 같은 말을 다시 하지 않는다.",
      behavior: ["열린 일과 약속을 하나씩 고르게 한다.", "받은 사람이 받기 전에는 내가 맡은 채로 남는다.", "고객에게 언제 누가 알리는지 정한다.", "조심할 점에는 사실만 적게 한다.", "거절하면 까닭을 보인다."],
      specs: [{ value: "받을 때까지", label: "내가 맡음" }, { value: "하나씩", label: "넘길 일" }],
      a11y: ["일마다 체크박스이고 끝나는 날을 함께 읽는다.", "보낸 뒤 제목으로 초점을 옮긴다."],
      prompt: "담당 넘기기(Customer handover): 받을 사람, 열린 일마다 넘길지, 조심할 점, 고객에게 알릴 말, 받았어요, 넘기는 날. 상태는 default, invalid, sent, accepted, declined, scheduled, failed, offline. 받을 때까지 내가 맡는다.",
      source: 'mobile/CustomerHandover.tsx',
      Demo: CustomerHandoverDemo,
    },
    {
      id: "renewal-watch",
      name: "재계약 살피기",
      english: "Renewal watch",
      description: "끝난 뒤에 알게 되지 않는다.",
      behavior: ["끝나는 날이 가까운 차례로 보인다.", "살펴볼 일은 본 것만 쓴다.", "\"떠날 것 같다\"고 단정하거나 확률을 붙이지 않는다.", "저절로 이어지는 계약이면 언제까지 말해야 하는지 쓴다.", "그만두는 까닭은 고객이 말한 대로 적는다."],
      specs: [{ value: "가까운 차례", label: "끝나는 날" }, { value: "본 것만", label: "살펴볼 일" }],
      a11y: ["남은 날을 말로 쓴다.", "근거는 목록이다.", "결과를 적으면 바뀐 상태를 알린다."],
      prompt: "재계약 살피기(Renewal watch): 끝나는 날, 남은 날, 살펴볼 일과 근거, 할 일, 값 바뀜, 결과 적기. 상태는 default, soon, signs, talked, renewed, ended, loading, empty, offline. 본 것만 쓴다.",
      source: 'mobile/RenewalWatch.tsx',
      Demo: RenewalWatchDemo,
    },
  ],
} satisfies KitGroup;
