import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BUDGET_ALLOCATION_ITEMS,
  CONTINGENCY_BREAKDOWN,
} from '../data/exhibitionData';
import {
  calculateBudgetSummary,
  calculateProductUnitEconomics,
  calculateSharkTankValuation,
} from './startupFinance';

test('14 budget items sum exactly to 16,350,000 implementation + 3,650,000 contingency = 20,000,000 VND', () => {
  assert.equal(BUDGET_ALLOCATION_ITEMS.length, 14);
  const summary = calculateBudgetSummary(BUDGET_ALLOCATION_ITEMS);
  assert.equal(summary.implementationTotal, 16_350_000);
  assert.equal(summary.contingencyTotal, 3_650_000);
  assert.equal(summary.grandTotal, 20_000_000);
  assert.equal(summary.withinCap, true);

  for (const item of BUDGET_ALLOCATION_ITEMS) {
    if (item.breakdown.length > 0) {
      const subSum = item.breakdown.reduce((acc, row) => acc + row.amount, 0);
      assert.equal(subSum, item.amount, `Sub-items for #${item.id} (${item.title}) must match item amount`);
    }
  }

  const contingencySum = CONTINGENCY_BREAKDOWN.reduce((acc, row) => acc + row.amount, 0);
  assert.equal(contingencySum, 3_650_000);
});

test('calculateProductUnitEconomics computes total cost, gross profit, margin, and break-even accurately', () => {
  const res = calculateProductUnitEconomics({
    aiImageCost: 200_000,
    aiVideoCost: 500_000,
    voiceCost: 150_000,
    audioLicenseCost: 150_000,
    postProductionCost: 300_000,
    researchReviewCost: 200_000,
    revisionCost: 100_000,
    allocatedOpsCost: 400_000,
    fixedPeriodCost: 4_800_000,
    sellingPrice: 3_200_000,
  });

  // directCost = 1,600,000; totalUnitCost = 2,000,000
  assert.equal(res.directCost, 1_600_000);
  assert.equal(res.totalUnitCost, 2_000_000);
  assert.equal(res.grossProfit, 1_200_000);
  assert.equal(res.grossMarginPercent, 37.5);
  // contributionMargin = 3,200,000 - 1,600,000 = 1,600,000 -> breakEven = 4,800,000 / 1,600,000 = 3
  assert.equal(res.contributionMargin, 1_600_000);
  assert.equal(res.breakEvenUnits, 3);
});

test('calculateProductUnitEconomics returns null break-even when selling price <= direct variable cost', () => {
  const res = calculateProductUnitEconomics({
    aiImageCost: 500_000,
    aiVideoCost: 500_000,
    voiceCost: 0,
    audioLicenseCost: 0,
    postProductionCost: 0,
    researchReviewCost: 0,
    revisionCost: 0,
    allocatedOpsCost: 200_000,
    fixedPeriodCost: 2_000_000,
    sellingPrice: 900_000,
  });

  assert.equal(res.breakEvenUnits, null);
  assert.equal(res.grossProfit, -300_000);
});

test('calculateSharkTankValuation computes post-money and pre-money valuations accurately', () => {
  const res = calculateSharkTankValuation({
    investmentAmount: 20_000_000,
    equityPercent: 10,
  });

  assert.equal(res.postMoneyValuation, 200_000_000);
  assert.equal(res.preMoneyValuation, 180_000_000);
  assert.equal(res.founderPercent, 90);

  const zeroEq = calculateSharkTankValuation({
    investmentAmount: 20_000_000,
    equityPercent: 0,
  });
  assert.equal(zeroEq.postMoneyValuation, null);
  assert.equal(zeroEq.preMoneyValuation, null);
});
