"use client";

import { useMemo, useRef, useState } from "react";
import { ArrowRight, Calculator, Info } from "lucide-react";
import { useLeadModal } from "@/components/LeadModalContext";
import { PROJECT_DATA } from "@/data/projectData";
import { trackEmiCalculatorInteract } from "@/lib/analytics";

const PRESET_BUDGETS = [
  { label: "₹2 Cr", value: 20_000_000 },
  { label: "₹2.5 Cr", value: 25_000_000 },
  { label: "₹3 Cr", value: 30_000_000 },
  { label: "₹4 Cr", value: 40_000_000 },
] as const;

function formatInr(amount: number): string {
  if (!Number.isFinite(amount) || amount < 0) return "₹0";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

function formatInrCompact(amount: number): string {
  if (!Number.isFinite(amount) || amount <= 0) return "₹0";
  if (amount >= 10_000_000) {
    const cr = amount / 10_000_000;
    return `₹${cr % 1 === 0 ? cr.toFixed(0) : cr.toFixed(2)} Cr`;
  }
  if (amount >= 100_000) {
    const lk = amount / 100_000;
    return `₹${lk % 1 === 0 ? lk.toFixed(0) : lk.toFixed(2)} Lakh`;
  }
  return formatInr(amount);
}

export function BudgetEmiEstimator() {
  const { openLeadModal } = useLeadModal();
  const hasTrackedRef = useRef(false);

  const [budget, setBudget] = useState<number>(25_000_000);

  function recordInteraction(nextBudget: number) {
    if (!hasTrackedRef.current) {
      hasTrackedRef.current = true;
      trackEmiCalculatorInteract(nextBudget);
    }
  }
  const [downPaymentPct, setDownPaymentPct] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(8.75);
  const [tenureYears, setTenureYears] = useState<number>(20);
  const [gstPct, setGstPct] = useState<number>(5);
  const [stampDutyPct, setStampDutyPct] = useState<number>(6);

  const metrics = useMemo(() => {
    const safeBudget = Math.max(1_000_000, Number.isFinite(budget) ? budget : 0);
    const downPayment = (safeBudget * downPaymentPct) / 100;
    const loanPrincipal = Math.max(0, safeBudget - downPayment);
    const monthlyRate = interestRate / 12 / 100;
    const totalMonths = tenureYears * 12;

    let monthlyEmi = 0;
    if (loanPrincipal > 0 && totalMonths > 0) {
      if (monthlyRate === 0) {
        monthlyEmi = loanPrincipal / totalMonths;
      } else {
        const factor = Math.pow(1 + monthlyRate, totalMonths);
        monthlyEmi = (loanPrincipal * monthlyRate * factor) / (factor - 1);
      }
    }

    const totalRepayment = monthlyEmi * totalMonths;
    const totalInterest = Math.max(0, totalRepayment - loanPrincipal);
    const estimatedGst = (safeBudget * gstPct) / 100;
    const estimatedStampDuty = (safeBudget * stampDutyPct) / 100;
    const estimatedUpfrontOutgo =
      downPayment + estimatedGst + estimatedStampDuty;

    return {
      safeBudget,
      downPayment,
      loanPrincipal,
      monthlyEmi,
      totalInterest,
      estimatedGst,
      estimatedStampDuty,
      estimatedUpfrontOutgo,
    };
  }, [budget, downPaymentPct, interestRate, tenureYears, gstPct, stampDutyPct]);

  return (
    <section
      aria-labelledby="budget-estimator-heading"
      className="mt-16 border hairline-gold bg-white p-6 shadow-sm sm:p-8 lg:p-10"
    >
      <div className="flex flex-col justify-between gap-4 border-b hairline-forest pb-6 md:flex-row md:items-end">
        <div>
          <div className="flex items-center gap-2 text-champagne">
            <Calculator className="h-4 w-4" />
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em]">
              Buyer Financial Planner
            </p>
          </div>
          <h2
            id="budget-estimator-heading"
            className="mt-2 font-serif text-3xl font-medium text-forest sm:text-4xl"
          >
            Interactive Budget &amp; EMI Estimator
          </h2>
        </div>
        <p className="max-w-sm border border-champagne/45 bg-limestone px-3.5 py-2 text-[0.7rem] leading-snug text-charcoal-muted">
          <strong className="text-forest">Indicative Buyer Planning Budget</strong>{" "}
          &mdash; not official {PROJECT_DATA.name} pricing. All values are
          user-editable for estimation only.
        </p>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-6 lg:col-span-7">
          <div>
            <label
              htmlFor="target-budget-input"
              className="flex items-baseline justify-between text-xs font-semibold uppercase tracking-[0.16em] text-forest"
            >
              <span>Target Property Budget (₹)</span>
              <span className="font-mono text-sm text-champagne">
                {formatInrCompact(metrics.safeBudget)}
              </span>
            </label>
            <input
              id="target-budget-input"
              type="number"
              min={5_000_000}
              max={150_000_000}
              step={500_000}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value) || 0)}
              className="mt-2 w-full border hairline-forest bg-limestone/45 px-4 py-3 font-mono text-base text-charcoal focus:border-forest focus:bg-white focus:outline-none"
            />
            <div className="mt-3 flex flex-wrap gap-2">
              {PRESET_BUDGETS.map((preset) => {
                const isSelected = budget === preset.value;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                    setBudget(preset.value);
                    trackEmiCalculatorInteract(preset.value);
                    hasTrackedRef.current = true;
                  }}
                    className={`border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      isSelected
                        ? "border-forest bg-forest text-champagne-light"
                        : "hairline-forest bg-limestone/60 text-forest hover:border-champagne"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <label
                htmlFor="down-payment-range"
                className="flex justify-between text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-forest"
              >
                <span>Down Payment</span>
                <span className="font-mono text-champagne">{downPaymentPct}%</span>
              </label>
              <input
                id="down-payment-range"
                type="range"
                min={10}
                max={60}
                step={5}
                value={downPaymentPct}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setDownPaymentPct(val);
                  recordInteraction(budget);
                }}
                className="mt-3 w-full accent-forest"
              />
              <p className="mt-1 text-[0.7rem] text-charcoal-muted">
                {formatInrCompact(metrics.downPayment)}
              </p>
            </div>

            <div>
              <label
                htmlFor="interest-rate-range"
                className="flex justify-between text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-forest"
              >
                <span>Interest (% p.a.)</span>
                <span className="font-mono text-champagne">
                  {interestRate.toFixed(2)}%
                </span>
              </label>
              <input
                id="interest-rate-range"
                type="range"
                min={6.5}
                max={12}
                step={0.25}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="mt-3 w-full accent-forest"
              />
              <p className="mt-1 text-[0.7rem] text-charcoal-muted">
                Adjustable home loan rate
              </p>
            </div>

            <div>
              <label
                htmlFor="tenure-range"
                className="flex justify-between text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-forest"
              >
                <span>Loan Tenure</span>
                <span className="font-mono text-champagne">{tenureYears} yrs</span>
              </label>
              <input
                id="tenure-range"
                type="range"
                min={5}
                max={30}
                step={1}
                value={tenureYears}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                className="mt-3 w-full accent-forest"
              />
              <p className="mt-1 text-[0.7rem] text-charcoal-muted">
                {tenureYears * 12} monthly instalments
              </p>
            </div>
          </div>

          {/* Indicative Statutory Charges */}
          <div className="border-t hairline-forest pt-5">
            <p className="flex items-start gap-2 text-[0.72rem] text-charcoal-muted">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne" />
              <span>
                Indicative &mdash; verify applicable West Bengal slabs &amp;
                rebates at registration and GST applicability on the official
                cost sheet.
              </span>
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="gst-pct-input"
                  className="block text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-forest"
                >
                  Indicative Under-Construction GST (%)
                </label>
                <input
                  id="gst-pct-input"
                  type="number"
                  min={0}
                  max={18}
                  step={0.5}
                  value={gstPct}
                  onChange={(e) => setGstPct(Math.max(0, Number(e.target.value) || 0))}
                  className="mt-1.5 w-full border hairline-forest bg-limestone/45 px-3.5 py-2.5 font-mono text-sm text-charcoal focus:border-forest focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="stamp-duty-input"
                  className="block text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-forest"
                >
                  Indicative WB Stamp Duty &amp; Reg. (%)
                </label>
                <input
                  id="stamp-duty-input"
                  type="number"
                  min={0}
                  max={15}
                  step={0.5}
                  value={stampDutyPct}
                  onChange={(e) =>
                    setStampDutyPct(Math.max(0, Number(e.target.value) || 0))
                  }
                  className="mt-1.5 w-full border hairline-forest bg-limestone/45 px-3.5 py-2.5 font-mono text-sm text-charcoal focus:border-forest focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Output Summary */}
        <div className="flex flex-col justify-between border border-champagne/55 bg-forest p-6 text-limestone sm:p-8 lg:col-span-5">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-champagne-light">
              Estimated Monthly EMI
            </p>
            <p className="mt-2 font-serif text-4xl font-medium text-limestone sm:text-5xl">
              {formatInr(metrics.monthlyEmi)}
            </p>
            <p className="mt-1 text-xs text-limestone/70">
              Loan Principal: {formatInrCompact(metrics.loanPrincipal)}
            </p>

            <dl className="mt-6 space-y-3 border-t border-limestone/15 pt-5 text-xs">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-limestone/75">Total Interest Payable</dt>
                <dd className="font-mono text-sm font-semibold text-limestone">
                  {formatInrCompact(metrics.totalInterest)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-limestone/75">
                  Down Payment ({downPaymentPct}%)
                </dt>
                <dd className="font-mono text-limestone">
                  {formatInrCompact(metrics.downPayment)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-limestone/75">
                  Indicative GST ({gstPct}%)
                </dt>
                <dd className="font-mono text-limestone">
                  {formatInrCompact(metrics.estimatedGst)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-limestone/75">
                  Indicative WB Stamp Duty/Reg ({stampDutyPct}%)
                </dt>
                <dd className="font-mono text-limestone">
                  {formatInrCompact(metrics.estimatedStampDuty)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-champagne/40 pt-3">
                <dt className="font-semibold uppercase tracking-[0.12em] text-champagne-light">
                  Est. Upfront Outgo
                </dt>
                <dd className="font-mono text-base font-semibold text-champagne-light">
                  {formatInrCompact(metrics.estimatedUpfrontOutgo)}
                </dd>
              </div>
            </dl>
          </div>

          <button
            type="button"
            onClick={() =>
              openLeadModal({
                intent: `Cost Sheet for Target Budget ${formatInrCompact(metrics.safeBudget)}`,
                source: "Budget & EMI Estimator",
              })
            }
            className="mt-7 inline-flex w-full items-center justify-center gap-2 border border-champagne bg-champagne px-5 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.16em] text-forest-deep transition-colors hover:bg-champagne-light"
          >
            <span>Get Official {PROJECT_DATA.name} Cost Sheet for This Budget</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </div>
    </section>
  );
}
