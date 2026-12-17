import test from 'node:test';
import assert from 'node:assert/strict';
import { calculatePolicyReturns, formatIndianCurrency, getFrequencyMultiplier } from './calculator.ts';
import { POLICIES } from '../data/policies.ts';

test('Catalog matches the 39 uploaded LIC policies across 9 categories', () => {
  assert.equal(POLICIES.length, 39);
});

test('Frequency multiplier computes standard actuarial loadings', () => {
  assert.equal(getFrequencyMultiplier('Yearly'), 1.0);
  assert.equal(getFrequencyMultiplier('Half-Yearly'), 0.51);
  assert.equal(getFrequencyMultiplier('Quarterly'), 0.26);
  assert.equal(getFrequencyMultiplier('Monthly'), 0.088);
});

test('Format Indian Currency handles Lakhs, Crores, and standard formatting', () => {
  assert.equal(formatIndianCurrency(100000, true), 'Rs. 1 Lakh');
  assert.equal(formatIndianCurrency(2500000, true), 'Rs. 25 Lakh');
  assert.equal(formatIndianCurrency(15000000, true), 'Rs. 1.50 Cr');
  assert.equal(formatIndianCurrency(46800, false), 'Rs. 46,800');
});

test('Jeevan Labh - 736 calculation returns positive maturity and returns multiple', () => {
  const labh = POLICIES.find((p) => p.id === 'lic-jeevan-labh-736')!;
  assert.ok(labh, 'Jeevan Labh - 736 should exist');

  const result = calculatePolicyReturns(labh, {
    policyId: labh.id,
    age: 30,
    gender: 'male',
    sumAssured: 1000000,
    termYears: 25,
    pptYears: 16,
    frequency: 'Yearly'
  });

  assert.ok(result.totalAnnualPremiumWithGst > 25000);
  assert.ok(result.estimatedMaturityAmount > 2000000);
  assert.ok(result.returnMultiple > 2);
});

test('Jeevan Umang - 745 gives 8% guaranteed annual survival benefit', () => {
  const umang = POLICIES.find((p) => p.id === 'lic-jeevan-umang-745')!;
  assert.ok(umang, 'Jeevan Umang - 745 should exist');

  const result = calculatePolicyReturns(umang, {
    policyId: umang.id,
    age: 30,
    gender: 'male',
    sumAssured: 1000000,
    termYears: 70,
    pptYears: 15,
    frequency: 'Yearly'
  });

  assert.equal(result.guaranteedSurvivalAnnualPayout, 80000);
  assert.ok(result.totalEstimatedFinancialBenefit > 5000000);
});

test('Jeevan Utsav - 771 gives 10% guaranteed annual survival benefit', () => {
  const utsav = POLICIES.find((p) => p.id === 'lic-jeevan-utsav-771')!;
  assert.ok(utsav, 'Jeevan Utsav - 771 should exist');

  const result = calculatePolicyReturns(utsav, {
    policyId: utsav.id,
    age: 30,
    gender: 'male',
    sumAssured: 1000000,
    termYears: 70,
    pptYears: 12,
    frequency: 'Yearly'
  });

  assert.equal(result.guaranteedSurvivalAnnualPayout, 100000);
  assert.ok(result.totalEstimatedFinancialBenefit > 5000000);
});

test('New Cancer Cover - 908 calculates fixed-benefit shield and Section 80D tax deduction', () => {
  const cancer = POLICIES.find((p) => p.id === 'lic-new-cancer-cover-908')!;
  assert.ok(cancer, 'New Cancer Cover - 908 should exist');

  const result = calculatePolicyReturns(cancer, {
    policyId: cancer.id,
    age: 35,
    gender: 'male',
    sumAssured: 1000000,
    termYears: 20,
    pptYears: 20,
    frequency: 'Yearly'
  });

  assert.equal(result.taxSectionApplicable, 'Section 80D');
  assert.ok(result.totalAnnualPremiumWithGst > 1500);
  assert.equal(result.estimatedMaturityAmount, 2200000);
});

test('YUVA TERM - 875 pure protection yields low premium with zero maturity return', () => {
  const termPlan = POLICIES.find((p) => p.id === 'lic-yuva-term-875')!;
  assert.ok(termPlan, 'YUVA TERM - 875 should exist');

  const result = calculatePolicyReturns(termPlan, {
    policyId: termPlan.id,
    age: 30,
    gender: 'male',
    isSmoker: false,
    sumAssured: 10000000,
    termYears: 30,
    pptYears: 30,
    frequency: 'Yearly'
  });

  assert.equal(result.estimatedMaturityAmount, 0);
  assert.ok(result.totalAnnualPremiumWithGst < 16000);
});
