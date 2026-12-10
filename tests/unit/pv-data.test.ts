/**
 * D3: the fictional product-visual figures reconcile (PRODUCT_VISUALS data rules).
 * Every total shown in a PV must equal the sum of the rows it summarises, and figures that appear in
 * more than one PV must agree.
 */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  OUTSTANDING, OUTSTANDING_TOTAL, P0014_LINES, P0014_TOTAL,
  INV0027_LINES, INV0027_TOTAL, INV0027_PAID, INV0027_BALANCE, money,
} from '../../src/data/pv';

const sum = (xs: readonly string[]) => Math.round(xs.reduce((t, x) => t + money(x), 0) * 100) / 100;
const lineOk = ([, qty, rate, amount]: readonly string[]) => parseFloat(qty) * money(rate) === money(amount);

describe('PV figures reconcile', () => {
  it('outstanding invoices sum to the shown total ($6,450.00)', () => {
    expect(sum(OUTSTANDING.map((r) => r.balance))).toBe(money(OUTSTANDING_TOTAL));
  });

  it('P-0014 lines are qty × rate and sum to $4,800.00', () => {
    P0014_LINES.forEach((l) => expect(lineOk(l)).toBe(true));
    expect(sum(P0014_LINES.map((l) => l[3]))).toBe(money(P0014_TOTAL));
  });

  it('INV-0027 lines sum to $2,400.00; paid + balance = total; the outstanding row shows the balance', () => {
    INV0027_LINES.forEach((l) => expect(lineOk(l)).toBe(true));
    expect(sum(INV0027_LINES.map((l) => l[3]))).toBe(money(INV0027_TOTAL));
    expect(money(INV0027_PAID) + money(INV0027_BALANCE)).toBe(money(INV0027_TOTAL));
    expect(OUTSTANDING.find((r) => r.no === 'INV-0027')?.balance).toBe(INV0027_BALANCE);
  });

  it('PV-01 shows the same outstanding figure as the table, and PV-11 total = 36 h × $80', () => {
    const pv01 = readFileSync('src/components/pv/PV01.astro', 'utf8');
    expect(pv01).toContain(`>${OUTSTANDING_TOTAL.replace('.00', '')}<`);
    const pv11 = readFileSync('src/components/pv/PV11.astro', 'utf8');
    expect(pv11).toContain('36 h × $80');
    expect(pv11).toContain(`$${(36 * 80).toLocaleString('en-US')}.00`);
  });
});
