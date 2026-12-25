import type { KitGroup } from '../types';
import { Demo as StockTransferDemo } from './StockTransfer';
import { Demo as StockHoldDemo } from './StockHold';
import { Demo as PutawayDemo } from './Putaway';
import { Demo as SlowStockDemo } from './SlowStock';
import { Demo as StockRecallDemo } from './StockRecall';
import { Demo as AssetLoanDemo } from './AssetLoan';
import { Demo as ItemLabelDemo } from './ItemLabel';
import { Demo as StockBundleDemo } from './StockBundle';

// 재고 관리: WSDS 1.28.0 명세 예제.
export default {
  platform: 'mobile',
  group: '재고 관리',
  order: 94,
  items: [
    {
      id: "stock-transfer",
      name: "창고 사이 옮기기",
      english: "Stock transfer",
      description: "가는 중인 물건이 사라지지 않는다.",
      behavior: ["보내면 두 창고 어디에도 세지 않고 가는 중으로 센다.", "옮긴 뒤 보내는 곳에 몇 개 남는지 쓴다.", "잡아 둔 것은 옮기지 못한다.", "받은 수가 다르면 보낸 쪽과 받은 쪽에 함께 알리고 까닭을 나중에 써도 된다.", "같은 곳끼리는 고르지 못한다.", "떠나기 전에만 되돌린다."],
      specs: [{ value: "가는 중", label: "따로 셈" }, { value: "함께 알림", label: "수가 다를 때" }],
      a11y: ["두 곳은 이름이 있는 고르기이다.", "모자란 수는 말로 쓴다."],
      prompt: "창고 사이 옮기기(Stock transfer): 보내는 곳과 받는 곳, 물건과 수, 남는 수, 가는 중, 받은 수, 모자란 것, 보내기, 받기. 상태는 default, invalid, not-enough, on-the-way, received, short, cancelled, failed, offline. 가는 중을 따로 센다.",
      source: 'mobile/StockTransfer.tsx',
      Demo: StockTransferDemo,
    },
    {
      id: "stock-hold",
      name: "재고 잡아 두기",
      english: "Stock hold",
      description: "약속한 물건을 다른 사람에게 팔지 않는다.",
      behavior: ["쓸 수 있는 수에서만 잡는다.", "잡으면 몇 개가 남는지 먼저 쓴다.", "끝나는 날이 없이는 잡지 못한다.", "날이 지나면 저절로 풀리고 맡은 사람에게 미리 알린다.", "남의 것을 풀려면 까닭을 남기고 그 사람에게 알린다.", "모자라면 가장 먼저 풀릴 것이 언제인지 쓴다."],
      specs: [{ value: "끝나는 날", label: "꼭 정함" }, { value: "저절로", label: "날이 지나면 풀림" }],
      a11y: ["줄마다 버튼 이름에 누구 몫인지 넣는다.", "남은 수를 알린다."],
      prompt: "재고 잡아 두기(Stock hold): 물건, 쓸 수 있는 수, 누구 몫, 몇 개, 언제까지, 잡아 둔 줄, 풀기, 늘리기. 상태는 default, invalid, not-enough, ending-soon, ended, released, empty, loading, failed, offline. 끝나는 날을 정한다.",
      source: 'mobile/StockHold.tsx',
      Demo: StockHoldDemo,
    },
    {
      id: "putaway",
      name: "넣을 자리 찾기",
      english: "Putaway",
      description: "아무 데나 넣고 찾아 헤매지 않는다.",
      behavior: ["자리 하나를 크게 보이고 왜 거기인지 한 줄로 쓴다.", "자리를 찍어야 넣은 것이 된다.", "다른 자리를 찍으면 맞는 자리와 다르다고 쓰고 거기 넣을지 묻는다.", "꽉 찼으면 몇 개까지 되는지와 나머지 자리를 준다.", "차게 둘 물건은 되는 자리만 보인다.", "무거운 것은 낮은 자리를 준다."],
      specs: [{ value: "하나만", label: "크게 보임" }, { value: "찍어야", label: "넣은 것" }],
      a11y: ["자리는 \"2구역 3줄 아래 칸\"처럼 말로 읽는다.", "찍은 결과를 글과 소리로 알린다."],
      prompt: "넣을 자리 찾기(Putaway): 물건과 수, 넣을 자리와 까닭, 자리 찍기, 다른 자리, 꽉 참, 나눠 넣기, 다음 물건. 상태는 default, wrong-place, full, split, chosen-other, put, all-put, no-place, failed, offline. 자리를 찍는다.",
      source: 'mobile/Putaway.tsx',
      Demo: PutawayDemo,
    },
    {
      id: "slow-stock",
      name: "안 나가는 물건",
      english: "Slow stock",
      description: "자리와 돈이 묶여 있지 않다.",
      behavior: ["묶인 돈이 큰 것부터 둔다.", "마지막으로 나간 날과 지금대로면 얼마나 걸리는지 셈을 쓴다.", "철을 타는 물건은 작년 이맘때와 함께 보이고 바로 느리다고 하지 않는다.", "할 일마다 받을 돈이나 드는 돈을 쓰고 모르면 모른다고 쓴다.", "버리기는 까닭과 한 번 더 확인을 받는다.", "누가 잘못 샀는지 쓰지 않는다."],
      specs: [{ value: "큰 것부터", label: "묶인 돈" }, { value: "작년과", label: "철을 타는 물건" }],
      a11y: ["할 일은 라디오 묶음이다.", "셈은 말로 읽는다."],
      prompt: "안 나가는 물건(Slow stock): 묶인 돈, 물건마다 마지막으로 나간 날과 수, 지금대로면 다 나가는 때, 값 내리기·돌려보내기·나누기·버리기, 정하기. 상태는 default, decided, seasonal, no-cost, all-moving, loading, failed, offline, error. 철을 타는지 함께 본다.",
      source: 'mobile/SlowStock.tsx',
      Demo: SlowStockDemo,
    },
    {
      id: "stock-recall",
      name: "판 물건 되찾기",
      english: "Stock recall",
      description: "위험한 물건을 더 쓰지 않게 한다.",
      behavior: ["먼저 남은 것을 못 나가게 멈춘다.", "물건이 있는 곳을 창고·가는 중·팔린 것으로 가르고 더하면 만든 수와 같은지 쓴다.", "맞지 않으면 모르는 수를 쓴다.", "산 사람에게 갈 말은 무엇이 문제인지, 쓰지 말라는 말, 돌려받는 길을 담고 광고를 넣지 않는다.", "닿지 않은 사람은 다른 길로 다시 알린다.", "화면은 안전하다고 하지 않는다."],
      specs: [{ value: "멈춤부터", label: "남은 것" }, { value: "모르는 수", label: "그대로 씀" }],
      a11y: ["멈춤은 경고로 알린다.", "세 곳의 수를 목록으로 준다."],
      prompt: "판 물건 되찾기(Stock recall): 왜 되찾는지, 묶음 번호, 창고에 남은 것·가는 중·팔린 것, 멈추기, 알리기와 닿은 수, 돌아온 수. 상태는 default, found, held, telling, unreachable, partly-back, done, unknown-lot, failed, offline. 멈춤부터 한다.",
      source: 'mobile/StockRecall.tsx',
      Demo: StockRecallDemo,
    },
    {
      id: "asset-loan",
      name: "장비 빌려주기",
      english: "Asset loan",
      description: "노트북이 어디 있는지 찾지 않는다.",
      behavior: ["빌려줄 때 있던 흠을 함께 적고 두 사람이 본다.", "돌려줄 날 전에 한 번 알린다.", "지나면 더 쓸지 먼저 묻는다.", "돌려받을 때 처음 상태와 견준다.", "잃어버렸다고 하면 탓하기 전에 안에 든 정보를 잠그게 한다.", "개인 물건은 적지 않는다."],
      specs: [{ value: "함께 적음", label: "빌리기 전 흠" }, { value: "먼저 물음", label: "더 쓸지" }],
      a11y: ["장비 줄은 이름, 번호, 누구에게, 언제까지로 읽는다.", "버튼 이름에 장비를 넣는다."],
      prompt: "장비 빌려주기(Asset loan): 장비와 번호, 빌린 사람, 돌려줄 날, 빌리기 전 상태, 돌려받기, 고장·잃음, 더 쓰기. 상태는 default, free, lent, due-soon, overdue, broken, lost, returned, failed, offline. 흠을 함께 적는다.",
      source: 'mobile/AssetLoan.tsx',
      Demo: AssetLoanDemo,
    },
    {
      id: "item-label",
      name: "물건 이름표 뽑기",
      english: "Item label",
      description: "잘못된 이름표를 붙이지 않는다.",
      behavior: ["진짜 크기의 비율로 미리 보인다.", "이름이 길면 어디서 잘리는지 보이고 짧은 이름을 쓰게 한다.", "먼저 한 장만 뽑아 볼 수 있다.", "코드 아래에 번호를 사람이 읽을 글로도 쓴다.", "몇 장인지는 받은 수를 넣어 준다.", "멈추면 몇 장까지 나왔는지 쓰고 나머지만 잇는다."],
      specs: [{ value: "한 장 먼저", label: "시험으로 뽑기" }, { value: "번호도", label: "코드 아래 글" }],
      a11y: ["미리보기는 들어간 글을 그대로 읽는다.", "코드 그림은 번호로 읽는다."],
      prompt: "물건 이름표 뽑기(Item label): 이름과 번호, 미리보기, 크기, 들어갈 것, 몇 장, 프린터, 시험으로 한 장, 뽑기. 상태는 default, invalid, too-long, no-code, test-printed, printing, printed, printer-off, failed, offline. 한 장 먼저 뽑아 본다.",
      source: 'mobile/ItemLabel.tsx',
      Demo: ItemLabelDemo,
    },
    {
      id: "stock-bundle",
      name: "묶음 만들고 풀기",
      english: "Stock bundle",
      description: "묶음과 낱개의 수가 어긋나지 않는다.",
      behavior: ["만들면 낱개가 줄고 묶음이 는다는 것을 앞뒤 수로 보인다.", "가장 적게 남은 것 때문에 몇 묶음까지 되는지 쓴다.", "더 많이 넣으면 무엇이 몇 개 모자란지 쓴다.", "풀면 낱개로 돌아가고 묶음 상자는 돌아오지 않는다고 쓴다.", "잡아 둔 낱개는 쓰지 않는다.", "바로 뒤에는 되돌릴 수 있다."],
      specs: [{ value: "앞뒤 수", label: "낱개와 묶음" }, { value: "몇 묶음까지", label: "가장 적은 것 때문에" }],
      a11y: ["만들기와 풀기는 라디오 묶음이다.", "앞뒤 수는 표로 준다."],
      prompt: "묶음 만들고 풀기(Stock bundle): 묶음 이름, 안에 든 것과 수, 만들 수 있는 수, 모자란 것, 몇 묶음, 만들기·풀기, 앞뒤 수. 상태는 default, make, open-up, not-enough, invalid, done, undone, failed, offline. 앞뒤 수를 보인다.",
      source: 'mobile/StockBundle.tsx',
      Demo: StockBundleDemo,
    },
  ],
} satisfies KitGroup;
