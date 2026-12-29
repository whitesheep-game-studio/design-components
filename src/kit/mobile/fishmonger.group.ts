import type { KitGroup } from '../types';
import { Demo as FishCheckDemo } from './FishCheck';
import { Demo as FishPrepDemo } from './FishPrep';
import { Demo as OriginSignDemo } from './OriginSign';
import { Demo as LiveTankDemo } from './LiveTank';
import { Demo as IceBedDemo } from './IceBed';
import { Demo as ShellPurgeDemo } from './ShellPurge';
import { Demo as CatchSizeDemo } from './CatchSize';
import { Demo as RawBoardDemo } from './RawBoard';

// 생선가게: WSDS 1.53.0 명세 예제.
export default {
  platform: 'mobile',
  group: '생선가게',
  order: 127,
  items: [
    {
      id: "fish-check",
      name: "생선 살피기",
      english: "Fish check",
      description: "느낌이 아니라 본 것으로 정한다.",
      behavior: ["볼 자리를 하나씩 보이고 그림의 같은 자리에 번호를 쓴다.", "맑음과 흐림처럼 본 대로 고르게 하고 신선도 점수를 내지 않는다.", "하나라도 다르면 진열하기를 보이지 않고 따로 둔다.", "모르겠어요도 답으로 받고 다른 사람과 함께 보게 한다.", "다 좋아도 회로 먹어도 된다고 쓰지 않는다.", "색 하나로 정하지 않는다.", "사진으로 대신 판단하지 않는다.", "볼 것과 말은 앱이 넘긴다."],
      specs: [{ value: "하나라도 다르면", label: "진열하기가 없음" }, { value: "모르겠어요", label: "다른 사람과 함께 봄" }],
      a11y: ["볼 자리와 고른 답, 몇 곳이 남았는지를 이어 읽는다."],
      prompt: "생선 살피기(Fish check): 생선 그림과 볼 자리 넷, 지금 볼 곳, 이래요·아니에요·모르겠어요, 본 것, 나온 말, 진열하기, 따로 두기. 상태는 default, looking, good, one-off, unsure, set-aside, displayed, failed, offline. 본 자리마다 답을 남긴다.",
      source: 'mobile/FishCheck.tsx',
      Demo: FishCheckDemo,
    },
    {
      id: "fish-prep",
      name: "손질 고르기",
      english: "Fish prep",
      description: "자른 뒤에 아쉬워하지 않는다.",
      behavior: ["할 요리를 고르면 많이 하는 손질을 먼저 보이고 다른 손질도 고를 수 있게 둔다.", "그림에 자를 자리를 줄로 긋고 버릴 곳은 빗금으로 보인다.", "머리와 뼈, 내장을 가져갈지 따로 묻고 버리는 쪽을 미리 골라 두지 않는다.", "칼을 대기 전에 고른 것을 한 문장으로 되묻는다.", "맞아요를 누른 뒤에만 다 했어요를 보인다.", "회로 뜨는 일은 이 화면에서 하지 않고 횟감 도마로 보낸다.", "손질의 종류는 앱이 넘긴다."],
      specs: [{ value: "머리와 뼈", label: "가져갈지 물음" }, { value: "칼을 대기 전", label: "한 문장으로 되물음" }],
      a11y: ["생선과 손질, 가져갈 것을 한 문장으로 읽는다."],
      prompt: "손질 고르기(Fish prep): 생선 그림과 자를 자리, 할 요리, 손질, 머리와 뼈, 소금, 손님께 되묻기, 맞아요, 다 했어요. 상태는 default, picked, asked, agreed, changed, done, failed, offline. 머리와 뼈를 어떻게 할지 묻는다.",
      source: 'mobile/FishPrep.tsx',
      Demo: FishPrepDemo,
    },
    {
      id: "origin-sign",
      name: "원산지 푯말",
      english: "Origin sign",
      description: "어디서 온 생선인지 한눈에 안다.",
      behavior: ["상자나 거래 명세에 적힌 말을 그대로 쓰고 짐작해서 채우지 않는다.", "푯말을 실제 비율로 미리 보이고 원산지 글자를 이름이나 값과 견준다.", "정한 크기보다 작으면 붙이기를 보이지 않고 키우기를 보인다.", "같은 어종의 원산지가 둘이면 한 수조에 두지 않고 칸을 나누게 한다.", "적힌 것이 없으면 팔지 않고 보낸 곳에 묻는다.", "나라에 등급을 매기거나 색으로 좋고 나쁨을 보이지 않는다.", "크기와 쓰는 말은 앱이 넘긴다."],
      specs: [{ value: "같은 어종이 섞이면", label: "칸을 나눔" }, { value: "적힌 것이 없으면", label: "팔지 않고 물어봄" }],
      a11y: ["생선 이름과 원산지, 글자 크기가 맞는지를 이어 읽는다."],
      prompt: "원산지 푯말(Origin sign): 생선 이름, 상자에 적힌 곳, 푯말 미리보기, 글자 크기, 최소 크기, 섞인 수조, 나누기, 붙였어요. 상태는 default, live, too-small, mixed, split, no-origin, asked, posted, failed, offline. 적힌 말을 그대로 쓴다.",
      source: 'mobile/OriginSign.tsx',
      Demo: OriginSignDemo,
    },
    {
      id: "live-tank",
      name: "활어 수조",
      english: "Live tank",
      description: "물고기가 뒤집히기 전에 안다.",
      behavior: ["세 값을 지금 값과 범위로 함께 쓰고 벗어난 것은 표시와 말로 보인다.", "여럿이 벗어나면 산소를 먼저 보이고 할 일을 하나만 앞에 둔다.", "했어요를 눌러도 괜찮다고 하지 않고 다시 잰 값이 범위에 들어야 괜찮다고 쓴다.", "값이 오지 않으면 마지막 값을 쓰지 않고 직접 재게 한다.", "죽은 물고기는 빼서 따로 두고 팔지 않는다.", "물에 약을 넣으라고 하지 않는다.", "화면이 펌프를 켜거나 끄지 않는다.", "범위와 할 일은 앱이 넘긴다."],
      specs: [{ value: "여럿이 벗어나면", label: "산소가 먼저" }, { value: "다시 잰 값", label: "들어야 괜찮다고 씀" }],
      a11y: ["벗어난 값과 먼저 할 일을 읽는다.", "값이 조금 바뀔 때마다 읽지 않는다."],
      prompt: "활어 수조(Live tank): 수조 그림과 공기 방울, 물 온도, 소금기, 산소, 범위, 먼저 할 일, 했어요, 다시 재기, 죽은 물고기 빼기. 상태는 default, ok, warm, low-oxygen, no-air, thin-salt, dead-fish, acted, no-reading, failed, offline. 먼저 할 일을 하나만 앞에 둔다.",
      source: 'mobile/LiveTank.tsx',
      Demo: LiveTankDemo,
    },
    {
      id: "ice-bed",
      name: "얼음 진열대",
      english: "Ice bed",
      description: "생선이 얼음 위에서 마르거나 따뜻해지지 않는다.",
      behavior: ["칸마다 얼음 두께를 그림의 높이로 보이고 cm도 쓴다.", "얼음이 얇으면 채우기를, 생선이 따뜻하면 언제부터인지를 먼저 묻는다.", "정한 시간 안이면 얼음을 채우고, 지났거나 모르면 빼 둔다.", "익힌 것과 바로 먹는 것이 날생선 옆에 있으면 자리 바꾸기를 먼저 보인다.", "채운 뒤에는 다시 잴 때를 쓴다.", "푯말은 생선에 꽂지 않고 옆에 세우게 한다.", "두께와 온도의 끝은 앱이 넘긴다."],
      specs: [{ value: "언제부터인지 모르면", label: "빼 둠" }, { value: "바로 먹는 것", label: "날생선과 떼어 둠" }],
      a11y: ["칸의 이름과 얼음 두께, 생선 온도, 할 일을 이어 읽는다."],
      prompt: "얼음 진열대(Ice bed): 진열대 그림과 칸, 얼음 두께, 생선 온도, 바로 먹는 것과 날것, 물 빠짐, 얼음 채우기, 자리 바꾸기, 빼 두기. 상태는 default, ok, thin-ice, warm-fish, touching, moved, filled, taken-out, failed, offline. 얼음과 생선 온도를 함께 본다.",
      source: 'mobile/IceBed.tsx',
      Demo: IceBedDemo,
    },
    {
      id: "shell-purge",
      name: "조개 해감",
      english: "Shell purge",
      description: "모래가 씹히거나 죽은 조개가 섞이지 않는다.",
      behavior: ["물의 양을 고르면 소금의 g을 함께 셈해 보인다.", "조개마다 시간이 다르므로 이름을 먼저 고른다.", "덮은 뒤에 시간을 재고 끝나는 때를 시각으로도 쓴다.", "덮개를 일찍 열면 남은 시간을 그대로 두고 다시 덮게 한다.", "시간이 끝나도 바로 담기를 보이지 않고 깨진 것과 두드려도 닫히지 않는 것을 고르게 한다.", "골라낸 것은 버린다고 쓰고 팔 것에 다시 넣지 않는다.", "소금기와 시간은 앱이 넘긴다."],
      specs: [{ value: "시간이 끝나면", label: "골라낸 뒤에 담음" }, { value: "덮개를 일찍 열면", label: "남은 시간을 이음" }],
      a11y: ["남은 시간을 정한 때에만 읽고, 끝나면 할 일을 읽는다."],
      prompt: "조개 해감(Shell purge): 조개 이름, 물과 소금, 덮개, 남은 시간, 덮개 열기, 두드려 보기, 골라낸 수, 담기. 상태는 default, salted, covered, half, ready, checking, sorted, packed, failed, offline. 닫히지 않는 것을 골라낸다.",
      source: 'mobile/ShellPurge.tsx',
      Demo: ShellPurgeDemo,
    },
    {
      id: "catch-size",
      name: "몸길이 재기",
      english: "Catch size",
      description: "너무 어린 물고기를 팔지 않는다.",
      behavior: ["어종을 먼저 고르고 그 어종을 재는 두 끝을 그림에 보인다.", "갈치처럼 재는 곳이 다르면 그 까닭과 함께 끝을 옮긴다.", "잰 값과 정한 크기를 같은 자 위에 놓는다.", "정한 크기와 같으면 넘은 것으로 보지 않는다.", "작거나 쉬는 때에 잡혔으면 팔지 않고 보낸 곳에 묻게 한다.", "규칙이 없는 어종은 규칙이 없다고 하지 않고 앱에 적힌 것이 없다고 쓴다.", "누구 잘못인지 쓰지 않는다.", "크기와 때, 확인한 날은 앱이 넘긴다."],
      specs: [{ value: "정한 크기와 같으면", label: "팔지 않음" }, { value: "갈치", label: "항문까지 잼" }],
      a11y: ["잰 끝과 몸길이, 정한 크기, 나온 말을 이어 읽는다."],
      prompt: "몸길이 재기(Catch size): 생선 그림과 자, 재는 두 끝, 몸길이, 정한 크기, 쉬는 때, 견준 말, 따로 두기, 보낸 곳에 묻기. 상태는 default, over, under, at-limit, by-vent, closed, asked, no-rule, failed, offline. 어디를 재는지 그림으로 보인다.",
      source: 'mobile/CatchSize.tsx',
      Demo: CatchSizeDemo,
    },
    {
      id: "raw-board",
      name: "횟감 도마",
      english: "Raw board",
      description: "껍질과 내장에 닿은 칼이 살에 닿지 않는다.",
      behavior: ["도마 두 개를 이름과 무늬로 나누어 그리고 색만으로 나누지 않는다.", "차례를 하나씩 마쳐야 다음 것이 나오고 회 뜨기는 도마와 칼, 장갑을 바꾼 뒤에만 보인다.", "뜨다가 다른 것을 만졌으면 바꾸기부터 다시 하게 한다.", "다 뜨면 때를 적고 언제까지 먹을지를 앱이 넘긴 대로 쓴다.", "간이 좋지 않은 분은 날것을 피하라는 말을 손님께 드릴 글에 넣는다.", "복어는 자격이 있는 사람만 손질한다고 쓰고 차례를 보이지 않는다.", "바닷물로 헹구라고 하지 않는다.", "회를 뜨면 안심해도 된다고 쓰지 않는다.", "차례와 말은 앱이 넘긴다."],
      specs: [{ value: "도마를 바꾸기 전", label: "회 뜨기가 없음" }, { value: "복어", label: "자격 있는 사람만" }],
      a11y: ["지금 할 일과 몇 번째인지, 쓰는 도마의 이름을 읽는다."],
      prompt: "횟감 도마(Raw board): 도마 두 개 그림, 차례, 지금 할 일, 흐르는 물, 도마 바꾸기, 칼과 장갑, 회 뜨기, 때, 복어, 멈추기. 상태는 default, washing, gutting, swapping, slicing, touched, licence, plated, failed, offline. 도마와 칼을 바꾸게 한다.",
      source: 'mobile/RawBoard.tsx',
      Demo: RawBoardDemo,
    },
  ],
} satisfies KitGroup;
