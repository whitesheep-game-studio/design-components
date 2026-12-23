import type { KitGroup } from '../types';
import { Demo as AccountCardDemo } from './AccountCard';
import { Demo as TransactionListDemo } from './TransactionList';
import { Demo as MoneyTransferDemo } from './MoneyTransfer';
import { Demo as TaxInvoiceDemo } from './TaxInvoice';
import { Demo as BankReconciliationDemo } from './BankReconciliation';
import { Demo as TrialBalanceDemo } from './TrialBalance';
import { Demo as BudgetTrackerDemo } from './BudgetTracker';
import { Demo as AgingReportDemo } from './AgingReport';

// WSDS 1.10.0 명세 예제.
export default {
  platform: 'mobile',
  group: '회계 · 금융',
  order: 36,
  items: [
    {
      id: "account-card",
      name: "계좌 카드",
      english: "Account card",
      description: "통장·법인 계좌의 지금 돈을 알고 보내기·내역 보기로 이어 간다.",
      behavior: ["잔액과 쓸 수 있는 돈이 다르면 둘 다 쓰고 까닭을 적는다.", "잔액 옆에 기준 시각을 둔다.", "새로 받지 못하면 앞 값을 지우지 않고 오래된 값이라고 쓴다.", "가리기는 모든 계좌에 함께 걸리고 다음에 열 때도 이어진다.", "합계는 연결된 계좌만 더하고 뺀 계좌 수를 쓴다."],
      specs: [{ value: "기준 시각", label: "잔액 옆" }, { value: "한 번에", label: "모든 계좌 가리기" }],
      a11y: ["제목이 있는 article이다.", "가리면 \"잔액 가림\"으로 읽고 숫자를 읽지 않는다.", "가리기 버튼은 눌림 상태를 알린다.", "계좌 번호는 끝 네 자리를 한 자리씩 읽는다."],
      prompt: "계좌 카드(Account card): 은행과 계좌 별명, 가린 계좌 번호와 복사, 잔액, 쓸 수 있는 돈, 기준 시각, 잔액 가리기, 보내기·내역. 상태는 default, hidden, stale, disconnected, frozen. 기준 시각을 잔액 옆에 둔다.",
      source: 'mobile/AccountCard.tsx',
      Demo: AccountCardDemo,
    },
    {
      id: "transaction-list",
      name: "거래 내역",
      english: "Transaction list",
      description: "계좌의 움직임을 날짜로 묶어 보이고 무엇인지 알아보게 한다.",
      behavior: ["들어온 돈에는 +, 나간 돈에는 −를 붙인다.", "처리 중인 줄은 맨 위에 따로 두고 합계에서 뺐다고 쓴다.", "취소된 줄은 지우지 않고 원래 줄에 취소 날짜를 잇는다.", "거르면 합계도 거른 것만 더하고 그렇다고 쓴다.", "분류를 고치면 비슷한 거래에도 적용할지 한 번 묻는다."],
      specs: [{ value: "+ / −", label: "부호와 말" }, { value: "뺀 것", label: "합계 아래에 쓰기" }],
      a11y: ["날짜는 제목이고 그 아래가 목록이다.", "줄은 \"편의점, 나감 3,200원, 남은 돈 41만 원\"으로 읽는다.", "찾은 개수를 한 번 알린다.", "색만으로 들어옴·나감을 나누지 않는다."],
      prompt: "거래 내역(Transaction list): 기간과 들어온 돈·나간 돈 합계, 찾기, 들어옴·나감 고르기, 날짜 묶음, 줄(보낸 곳·분류·메모·금액·남은 돈), 처리 중 표시. 상태는 default, filtered, empty, no-result, pending, cancelled, loading, failed. 부호와 말을 함께 쓴다.",
      source: 'mobile/TransactionList.tsx',
      Demo: TransactionListDemo,
    },
    {
      id: "money-transfer",
      name: "송금하기",
      english: "Money transfer",
      description: "잘못 보내지 않도록 받는 사람 이름을 확인한 뒤 돈을 보낸다.",
      behavior: ["이름을 확인하기 전에는 다음으로 가지 않는다.", "금액 아래에 \"12만 원\"처럼 읽는 말을 쓴다.", "확인 화면은 받는 이름·계좌·금액·수수료를 모두 보이고 버튼에 금액을 쓴다.", "보내기는 한 번만 되게 하고, 결과를 모르면 다시 보내지 말고 내역을 확인하라고 쓴다.", "처음 보내는 곳은 그렇다고 알린다."],
      specs: [{ value: "이름", label: "확인한 뒤 다음" }, { value: "금액", label: "버튼에 쓰기" }],
      a11y: ["금액 칸은 숫자 자판을 띄우고 읽는 말을 설명으로 잇는다.", "오류는 칸마다 남은 돈과 한도를 말한다.", "확인 화면이 열리면 제목으로 초점이 간다.", "결과는 status로 한 번 알린다."],
      prompt: "송금하기(Money transfer): 보낼 계좌와 잔액, 받는 계좌, 확인한 이름, 금액과 한글 읽기, 빠른 금액, 받는 분께 보일 말, 확인 화면, 결과. 상태는 editing, checking-name, name-mismatch, over-balance, over-limit, reviewing, sending, sent, unknown-result, failed. 받는 사람 이름을 확인하고 보낸다.",
      source: 'mobile/MoneyTransfer.tsx',
      Demo: MoneyTransferDemo,
    },
    {
      id: "tax-invoice",
      name: "세금계산서",
      english: "Tax invoice",
      description: "주고받은 세금계산서가 제대로 갔는지 보고, 틀리면 수정 세금계산서로 고친다.",
      behavior: ["발행한 것은 고치거나 지우지 않는다.", "틀리면 까닭을 고르고 수정 세금계산서를 새로 발행해 앞뒤를 잇는다.", "까닭마다 몇 장이 나가는지 미리 쓴다.", "전송이 거절되면 까닭과 고칠 곳을 쓴다.", "공급가액과 세액은 따로 보이고 합이 맞는지 확인한다."],
      specs: [{ value: "0번", label: "발행 뒤 고치기" }, { value: "3가지", label: "수정 까닭" }],
      a11y: ["파는 쪽과 사는 쪽은 제목이 있는 묶음이다.", "품목은 표이고 머리글을 잇는다.", "전송 상태는 색과 함께 글자로 쓴다.", "등록번호는 세 묶음으로 끊어 읽는다."],
      prompt: "세금계산서(Tax invoice): 승인 번호, 파는 쪽과 사는 쪽(등록번호·이름), 작성일, 품목, 공급가액·세액·합계, 전송 상태, 수정 발행과 까닭, 이어진 계산서. 상태는 issued, sending, accepted, rejected, amended, cancelled. 수정한 계산서를 원래 것에 잇는다.",
      source: 'mobile/TaxInvoice.tsx',
      Demo: TaxInvoiceDemo,
    },
    {
      id: "bank-reconciliation",
      name: "통장 맞추기",
      english: "Bank reconciliation",
      description: "통장에 찍힌 돈과 장부에 쓴 돈을 한 건씩 맞춰 남는 차이를 찾는다.",
      behavior: ["양쪽에서 하나씩 고르면 차액을 바로 보이고 0원일 때 맞추기를 켠다.", "제안에는 금액이 같고 날짜가 하루 차이라는 까닭을 쓴다.", "제안을 저절로 확정하지 않는다.", "장부에 없는 줄은 그 값으로 새 전표를 쓰게 한다.", "남은 차이가 0원이 아니면 끝내지 못하고 남은 건수를 쓴다."],
      specs: [{ value: "0원", label: "맞추는 조건" }, { value: "사람이", label: "제안 확정" }],
      a11y: ["두 목록에 저마다 제목이 있고 줄은 고를 수 있는 버튼이다.", "고른 뒤 차액을 알린다.", "맞추면 결과와 남은 건수를 알리고 초점은 다음 줄로 간다.", "끌어다 놓기 말고 누르기로도 된다."],
      prompt: "통장 맞추기(Bank reconciliation): 통장 줄, 장부 줄, 짝 제안과 까닭, 맞추기·풀기, 장부에 새로 쓰기, 남은 차이, 끝내기. 상태는 unmatched, suggested, matched, difference, no-book, closed. 차액을 늘 숫자로 보인다.",
      source: 'mobile/BankReconciliation.tsx',
      Demo: BankReconciliationDemo,
    },
    {
      id: "trial-balance",
      name: "시산표",
      english: "Trial balance",
      description: "한 기간의 계정 잔액을 모아 합이 맞는지, 어디가 이상한지 찾는다.",
      behavior: ["합계는 표 아래에 늘 보인다.", "맞지 않으면 차액과 볼 곳을 쓴다.", "계정을 누르면 그 계정의 거래로 간다.", "잔액이 0인 계정은 숨기되 몇 개인지 쓴다.", "돈의 단위(원·천 원)를 표 위에 쓰고 천 원으로 바꾸면 반올림했다고 알린다."],
      specs: [{ value: "늘", label: "합계 보이기" }, { value: "차액", label: "볼 곳과 함께" }],
      a11y: ["표이고 묶음 이름은 줄 머리글이다.", "숫자는 오른쪽에 맞추고 빈칸은 \"없음\"으로 읽는다.", "맞는지는 표 앞의 글로도 알린다.", "접기 버튼에 묶음 이름과 펼침 상태가 있다."],
      prompt: "시산표(Trial balance): 기간, 계정 묶음(자산·부채·자본·수익·비용), 계정 이름과 번호, 차변·대변, 묶음 소계, 합계와 맞음 표시, 전기 비교. 상태는 balanced, unbalanced, collapsed, zero-hidden, closed-period, loading. 차액이 있으면 볼 곳을 함께 준다.",
      source: 'mobile/TrialBalance.tsx',
      Demo: TrialBalanceDemo,
    },
    {
      id: "budget-tracker",
      name: "예산 현황",
      english: "Budget tracker",
      description: "부서·항목마다 얼마 남았는지 알고 넘기 전에 멈춘다.",
      behavior: ["쓴 돈과 쓰기로 한 돈을 나눠 보이고 남은 돈에서는 둘 다 뺀다.", "넘은 항목을 위로 올리고 얼마 넘었는지 쓴다.", "이대로면 얼마나 쓸지는 어림값이라고 쓴다.", "예산이 없는 항목은 막대를 그리지 않는다.", "막대는 100%에서 멈추고 넘은 양은 글자로 쓴다."],
      specs: [{ value: "2가지", label: "쓴 돈·결재 중" }, { value: "100%", label: "막대 끝" }],
      a11y: ["항목마다 \"마케팅, 예산 500만 원 가운데 420만 원 씀, 80만 원 남음\"으로 읽는다.", "막대는 meter이고 값을 글자로 준다.", "넘음은 색과 함께 말로 쓴다."],
      prompt: "예산 현황(Budget tracker): 기간과 지난 날, 항목 이름, 쓴 돈, 쓰기로 한 돈(결재 중), 남은 돈, 막대, 이대로면 어떻게 되는지, 넘은 항목. 상태는 under, near-limit, over, no-budget, closed. 결재 중인 돈을 함께 뺀다.",
      source: 'mobile/BudgetTracker.tsx',
      Demo: BudgetTrackerDemo,
    },
    {
      id: "aging-report",
      name: "받을 돈 · 줄 돈",
      english: "Aging report",
      description: "누구에게 얼마를 오래 못 받았는지 보고 연락한다.",
      behavior: ["기간 칸을 누르면 그 칸의 거래처만 남는다.", "기준 날짜를 쓰고 며칠 늦었는지는 기한부터 센다.", "오래된 돈이 큰 거래처를 위에 둔다.", "알림을 보내기 전에 받는 사람과 글을 보이고 마지막에 연락한 날을 쓴다.", "다투는 돈은 따로 표시하고 알림에서 뺀다."],
      specs: [{ value: "4칸", label: "늦은 기간" }, { value: "제외", label: "다투는 돈 알림" }],
      a11y: ["기간 칸은 고를 수 있는 버튼 묶음이고 금액과 건수를 읽는다.", "표의 머리글을 잇는다.", "색과 함께 \"62일 늦음\"을 쓴다.", "좁은 화면은 거래처마다 묶음으로 읽는다."],
      prompt: "받을 돈 · 줄 돈(Aging report): 받을 돈·줄 돈 고르기, 합계, 기간 칸(기한 전·30일·60일·90일·그 뒤), 거래처마다 금액, 가장 늦은 날, 연락 기록, 알림 보내기. 상태는 current, overdue, long-overdue, partly-paid, disputed, empty. 며칠 늦었는지 숫자로 쓴다.",
      source: 'mobile/AgingReport.tsx',
      Demo: AgingReportDemo,
    },
  ],
} satisfies KitGroup;
