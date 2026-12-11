export interface BudgetLineDetail {
  label: string;
  amount: number;
}

export interface BudgetCategoryItem {
  id: number;
  title: string;
  amount: number;
  isContingency?: boolean;
  notes?: string[];
  breakdown: BudgetLineDetail[];
}

export interface BudgetSummary {
  implementationTotal: number;
  contingencyTotal: number;
  grandTotal: number;
  withinCap: boolean;
  capAmount: number;
}

export const CAPITAL_CAP_VND = 20_000_000;

export function calculateBudgetSummary(items: BudgetCategoryItem[]): BudgetSummary {
  const implementationTotal = items
    .filter((item) => !item.isContingency)
    .reduce((sum, item) => sum + item.amount, 0);

  const contingencyTotal = items
    .filter((item) => Boolean(item.isContingency))
    .reduce((sum, item) => sum + item.amount, 0);

  const grandTotal = implementationTotal + contingencyTotal;

  return {
    implementationTotal,
    contingencyTotal,
    grandTotal,
    withinCap: grandTotal <= CAPITAL_CAP_VND,
    capAmount: CAPITAL_CAP_VND,
  };
}

export interface ProductCostInput {
  aiImageCost: number;
  aiVideoCost: number;
  voiceCost: number;
  audioLicenseCost: number;
  postProductionCost: number;
  researchReviewCost: number;
  allocatedOpsCost: number;
  revisionCost: number;
  fixedPeriodCost: number;
  sellingPrice: number;
}

export interface ProductCostResult {
  directCost: number;
  allocatedOpsCost: number;
  totalUnitCost: number;
  grossProfit: number;
  grossMarginPercent: number;
  contributionMargin: number;
  breakEvenUnits: number | null;
  breakEvenExact: number | null;
}

function clampNonNegative(n: number): number {
  if (!Number.isFinite(n) || n < 0) {
    return 0;
  }
  return n;
}

export function calculateProductUnitEconomics(input: ProductCostInput): ProductCostResult {
  const aiImageCost = clampNonNegative(input.aiImageCost);
  const aiVideoCost = clampNonNegative(input.aiVideoCost);
  const voiceCost = clampNonNegative(input.voiceCost);
  const audioLicenseCost = clampNonNegative(input.audioLicenseCost);
  const postProductionCost = clampNonNegative(input.postProductionCost);
  const researchReviewCost = clampNonNegative(input.researchReviewCost);
  const allocatedOpsCost = clampNonNegative(input.allocatedOpsCost);
  const revisionCost = clampNonNegative(input.revisionCost);
  const fixedPeriodCost = clampNonNegative(input.fixedPeriodCost);
  const sellingPrice = clampNonNegative(input.sellingPrice);

  const directCost =
    aiImageCost +
    aiVideoCost +
    voiceCost +
    audioLicenseCost +
    postProductionCost +
    researchReviewCost +
    revisionCost;

  const totalUnitCost = directCost + allocatedOpsCost;
  const grossProfit = sellingPrice - totalUnitCost;
  const grossMarginPercent =
    sellingPrice > 0 ? Number(((grossProfit / sellingPrice) * 100).toFixed(1)) : 0;

  const contributionMargin = sellingPrice - directCost;
  const breakEvenExact =
    contributionMargin > 0 ? fixedPeriodCost / contributionMargin : null;
  const breakEvenUnits =
    breakEvenExact !== null ? Math.ceil(breakEvenExact) : null;

  return {
    directCost,
    allocatedOpsCost,
    totalUnitCost,
    grossProfit,
    grossMarginPercent,
    contributionMargin,
    breakEvenUnits,
    breakEvenExact:
      breakEvenExact !== null ? Number(breakEvenExact.toFixed(2)) : null,
  };
}

export interface SharkTankInput {
  investmentAmount: number;
  equityPercent: number;
}

export interface SharkTankResult {
  investmentAmount: number;
  equityPercent: number;
  postMoneyValuation: number | null;
  preMoneyValuation: number | null;
  founderPercent: number;
}

export function calculateSharkTankValuation(input: SharkTankInput): SharkTankResult {
  const investmentAmount = clampNonNegative(input.investmentAmount);
  const safeEquity = Math.min(100, Math.max(0, Number.isFinite(input.equityPercent) ? input.equityPercent : 0));

  if (safeEquity <= 0) {
    return {
      investmentAmount,
      equityPercent: 0,
      postMoneyValuation: null,
      preMoneyValuation: null,
      founderPercent: 100,
    };
  }

  const postMoneyValuation = Math.round(investmentAmount / (safeEquity / 100));
  const preMoneyValuation = postMoneyValuation - investmentAmount;

  return {
    investmentAmount,
    equityPercent: Number(safeEquity.toFixed(2)),
    postMoneyValuation,
    preMoneyValuation,
    founderPercent: Number((100 - safeEquity).toFixed(2)),
  };
}

export function formatVnd(amount: number): string {
  return `${Math.round(amount).toLocaleString('vi-VN')} VNĐ`;
}
