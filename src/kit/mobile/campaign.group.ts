import type { KitGroup } from '../types';
import { Demo as CampaignSendDemo } from './CampaignSend';
import { Demo as AbTestDemo } from './AbTest';
import { Demo as CampaignLinkDemo } from './CampaignLink';
import { Demo as AdSpendDemo } from './AdSpend';
import { Demo as ChannelResultDemo } from './ChannelResult';
import { Demo as CouponMakerDemo } from './CouponMaker';
import { Demo as ContentCalendarDemo } from './ContentCalendar';
import { Demo as ReviewReplyDemo } from './ReviewReply';

// 마케팅: WSDS 1.29.0 명세 예제.
export default {
  platform: 'mobile',
  group: '마케팅',
  order: 97,
  items: [
    {
      id: "campaign-send",
      name: "광고 보내기 전 확인",
      english: "Campaign send",
      description: "보내면 안 되는 사람에게 가지 않는다.",
      behavior: ["받겠다고 한 사람만 세고 빠진 사람은 까닭마다 수로 쓴다.", "밤에 보내면 밤에도 받겠다고 한 사람만 남긴다.", "광고 표시, 보낸 곳, 받지 않는 길이 없으면 보내지 못한다.", "나에게 먼저 보내 보게 한다.", "보내기 전에 사람 수를 다시 묻고, 예약한 것은 멈출 수 있는 때를 쓴다."],
      specs: [{ value: "받겠다고 한", label: "사람만" }, { value: "밤에는", label: "따로 받은 사람만" }],
      a11y: ["빠진 것은 위에 모아 고칠 곳으로 잇는다.", "받을 사람 수가 바뀌면 멈춘 뒤 한 번 읽는다."],
      prompt: "광고 보내기 전 확인(Campaign send): 받을 사람 수와 빠진 수와 까닭, 보낼 때, 미리 보기, (광고) 표시, 받지 않기 길, 나에게 보내 보기, 보내기, 멈추기. 상태는 default, night, no-consent, missing-label, missing-unsubscribe, test-sent, confirming, scheduled, stopped, failed, offline. 빠진 까닭을 쓴다.",
      source: 'mobile/CampaignSend.tsx',
      Demo: CampaignSendDemo,
    },
    {
      id: "ab-test",
      name: "두 안 견주기",
      english: "A/B test",
      description: "우연을 실력으로 읽지 않는다.",
      behavior: ["볼 수 하나와 필요한 사람 수를 시작하기 전에 정한다.", "다 모이기 전에는 어느 쪽이 낫다고 쓰지 않는다.", "일찍 끝내면 왜 믿기 어려운지 쓴다.", "차이가 없는 것도 결과라고 쓴다.", "다른 수가 나빠지지 않았는지 함께 보인다.", "나눈 수가 크게 다르면 시험이 고장 났다고 알린다."],
      specs: [{ value: "다 모이기 전", label: "아직 몰라요" }, { value: "차이 없음", label: "도 결과" }],
      a11y: ["두 안을 표로 준다.", "\"아직 몰라요\"를 색 없이 글로 쓴다."],
      prompt: "두 안 견주기(A/B test): 무엇을 바꿨는지, 볼 수 하나, 필요한 사람 수, 안마다 사람과 수, 아직 몰라요, 끝내기, 고르기. 상태는 default, running, too-early, no-difference, better, worse, stopped, chosen, broken-split, loading, failed, offline. 필요한 수를 먼저 정한다.",
      source: 'mobile/AbTest.tsx',
      Demo: AbTestDemo,
    },
    {
      id: "campaign-link",
      name: "어디서 왔는지 아는 주소",
      english: "Campaign link",
      description: "어느 글을 보고 왔는지 섞이지 않는다.",
      behavior: ["전에 쓴 이름을 골라 쓰게 해 \"인스타\"와 \"instagram\"이 갈라지지 않게 한다.", "주소에 사람 이름, 전화번호, 메일을 넣지 못하게 한다.", "갈 곳이 열리는지는 확인하지 않았으면 그렇게 쓴다.", "빈칸과 큰 글자는 저절로 고치고 고친 것을 보인다.", "만든 주소는 복사하고 한 줄로 읽을 수 있다."],
      specs: [{ value: "전에 쓴 이름", label: "골라 씀" }, { value: "사람 정보", label: "넣지 못함" }],
      a11y: ["만든 주소는 읽기만 되는 칸이고 복사했는지 알린다.", "틀린 칸으로 초점을 옮긴다."],
      prompt: "어디서 왔는지 아는 주소(Campaign link): 갈 곳, 올릴 곳, 무슨 일로, 만든 주소, 복사, 이미 쓴 이름, 큐알. 상태는 default, invalid-url, new-name, duplicate, created, copied, copy-failed, offline. 전에 쓴 이름을 고르게 한다.",
      source: 'mobile/CampaignLink.tsx',
      Demo: CampaignLinkDemo,
    },
    {
      id: "ad-spend",
      name: "광고비 지켜보기",
      english: "Ad spend",
      description: "달이 끝나기 전에 돈이 떨어지지 않는다.",
      behavior: ["쓴 돈과 오늘까지 쓸 몫을 함께 둔다.", "이대로면 언제 다 쓰는지 날로 쓴다.", "광고 회사의 수는 늦게 오므로 언제 것인지 쓴다.", "한 곳을 멈추면 무엇이 바뀌는지 먼저 쓴다.", "옮길 때는 두 곳의 뒤를 함께 보인다.", "돈을 저절로 늘리지 않는다."],
      specs: [{ value: "다 쓰는 날", label: "먼저" }, { value: "언제 것", label: "늦게 온 수" }],
      a11y: ["막대는 숨기고 \"300만 원 가운데 210만 원\"으로 읽는다.", "멈춤은 글로 쓴다."],
      prompt: "광고비 지켜보기(Ad spend): 쓴 돈과 정한 돈, 오늘까지 쓸 몫, 이대로면 다 쓰는 날, 곳마다 쓴 돈, 멈추기, 옮기기, 알림. 상태는 default, on-pace, fast, slow, over, paused, moving, late-data, loading, failed, offline. 다 쓰는 날을 쓴다.",
      source: 'mobile/AdSpend.tsx',
      Demo: AdSpendDemo,
    },
    {
      id: "channel-result",
      name: "어디서 사러 왔는지",
      english: "Channel result",
      description: "돈을 어디에 더 쓸지 안다.",
      behavior: ["온 사람이 아니라 산 사람과 한 명에게 든 돈으로 견준다.", "처음 본 곳으로 셀지 마지막 본 곳으로 셀지 고르고, 바꾸면 수가 달라진다고 쓴다.", "어디서 왔는지 모르는 것을 숨기지 않는다.", "산 사람이 적으면 견주기 이르다고 쓴다.", "돈을 안 쓴 곳은 0원이라고 쓰고 나누지 않는다."],
      specs: [{ value: "한 명에게", label: "든 돈으로" }, { value: "모르는 곳", label: "숨기지 않음" }],
      a11y: ["표로 읽히고 줄 머리에 온 곳을 둔다.", "셈하는 길을 바꾸면 바뀐 것을 알린다."],
      prompt: "어디서 사러 왔는지(Channel result): 온 곳마다 온 사람·산 사람·한 명에게 든 돈, 셈하는 길, 모르는 곳, 기간, 표. 상태는 default, first-touch, last-touch, few-orders, unknown-high, empty, loading, failed, offline, error. 셈하는 길을 쓴다.",
      source: 'mobile/ChannelResult.tsx',
      Demo: ChannelResultDemo,
    },
    {
      id: "coupon-maker",
      name: "쿠폰 만들기",
      english: "Coupon maker",
      description: "생각보다 많이 깎이지 않는다.",
      behavior: ["가장 많이 나갈 돈을 장수로 셈해 보인다.", "퍼센트로 깎으면 가장 많이 깎는 돈을 정하게 한다.", "들어온 값보다 싸게 팔리면 알린다.", "손님이 볼 조건을 그대로 미리 보이고 작은 글씨로 숨기지 않는다.", "이미 받은 쿠폰은 멈춰도 쓸 수 있는지 쓴다."],
      specs: [{ value: "가장 많이", label: "나갈 돈" }, { value: "손님이 볼", label: "조건 그대로" }],
      a11y: ["고르기는 라디오 묶음이다.", "셈한 돈은 멈춘 뒤 한 번 읽는다."],
      prompt: "쿠폰 만들기(Coupon maker): 깎는 길과 값, 얼마부터, 가장 많이, 몇 장, 언제까지, 겹쳐 쓰기, 가장 많이 나갈 돈, 손님이 볼 모습, 만들기. 상태는 default, invalid, loss, no-limit, preview, created, stopped, failed, offline. 가장 많이 나갈 돈을 쓴다.",
      source: 'mobile/CouponMaker.tsx',
      Demo: CouponMakerDemo,
    },
    {
      id: "content-calendar",
      name: "글 올릴 날",
      english: "Content calendar",
      description: "빈 날과 겹친 날을 미리 안다.",
      behavior: ["날마다 글 이름, 올릴 곳, 어디까지 됐는지 쓴다.", "내일 올릴 것이 아직 안 됐으면 알린다.", "같은 때 같은 곳에 겹치면 알린다.", "날은 고르기로 옮기고 되돌릴 수 있다.", "올리지 못했으면 올린 것처럼 두지 않는다.", "쉬는 날과 슬픈 일이 있는 날에는 멈출지 묻는다."],
      specs: [{ value: "어디까지", label: "글마다 씀" }, { value: "못 올림", label: "그대로 알림" }],
      a11y: ["좁은 화면에서는 날짜 순서의 목록이다.", "날 옮기기는 버튼과 고르기로 한다."],
      prompt: "글 올릴 날(Content calendar): 한 주, 날마다 올릴 글과 곳과 맡은 사람과 걸음, 빈 날, 겹침, 날 옮기기, 더하기. 상태는 default, overlap, not-ready, moved, undone, posted, post-failed, empty, loading, failed, offline. 어디까지 됐는지 쓴다.",
      source: 'mobile/ContentCalendar.tsx',
      Demo: ContentCalendarDemo,
    },
    {
      id: "review-reply",
      name: "후기에 답하기",
      english: "Review reply",
      description: "화난 손님에게도 도움이 되는 답을 쓴다.",
      behavior: ["답은 모두가 본다고 먼저 쓴다.", "처음 글은 넣어만 주고 사람이 고친 뒤 올린다.", "전화번호나 주문 번호가 있으면 올리기 전에 막는다.", "별을 올려 달라거나 지워 달라고 쓰면 다시 생각하게 한다.", "나쁜 후기를 숨기는 버튼을 두지 않고, 규칙을 어긴 것만 알릴 수 있다."],
      specs: [{ value: "모두가 봄", label: "먼저 씀" }, { value: "개인 정보", label: "올리기 전 막음" }],
      a11y: ["별은 \"5점 가운데 2점\"으로 읽는다.", "막은 까닭을 답 칸에 잇는다."],
      prompt: "후기에 답하기(Review reply): 후기와 별, 산 것과 날, 답 칸, 모두가 본다는 말, 처음 글 넣기, 살필 말, 올리기, 고치기. 상태는 default, low-rating, draft-inserted, private-info, too-long, posted, edited, reported, failed, offline. 무엇을 고칠지 쓴다.",
      source: 'mobile/ReviewReply.tsx',
      Demo: ReviewReplyDemo,
    },
  ],
} satisfies KitGroup;
