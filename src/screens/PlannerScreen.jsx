import { useMemo, useState } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { FormField } from '../components/ui/FormField';
import { SectionHeader } from '../components/ui/SectionHeader';

const DEFAULT_INPUTS = {
  monthlyExpenses: '4000',
  currentSavings: '25000',
  years: '15',
};

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

// Educational Financial Freedom Planner using transparent baseline assumptions (not financial advice).
export function PlannerScreen({ onOpenContactSheet }) {
  const [inputs, setInputs] = useState(DEFAULT_INPUTS);

  const handleChange = (key, rawValue) => {
    const cleaned = rawValue.replace(/[^\d.]/g, '');
    setInputs((prev) => ({ ...prev, [key]: cleaned }));
  };

  const parsed = useMemo(() => {
    const monthly = Number(inputs.monthlyExpenses);
    const savings = Number(inputs.currentSavings || 0);
    const years = Number(inputs.years);

    const errors = {};
    if (!inputs.monthlyExpenses || !Number.isFinite(monthly) || monthly <= 0) {
      errors.monthlyExpenses = 'Enter monthly expenses greater than $0.';
    }
    if (inputs.currentSavings !== '' && (!Number.isFinite(savings) || savings < 0)) {
      errors.currentSavings = 'Enter $0 or more for current savings.';
    }
    if (!inputs.years || !Number.isFinite(years) || years < 1 || years > 60) {
      errors.years = 'Enter a timeline between 1 and 60 years.';
    }

    if (Object.keys(errors).length > 0) {
      return { valid: false, errors };
    }

    const annualExpenses = monthly * 12;
    const targetAmount = annualExpenses * 25;
    const remainingGap = Math.max(0, targetAmount - savings);
    const monthlyPace = remainingGap / (years * 12);

    return {
      valid: true,
      errors: {},
      annualExpenses,
      targetAmount,
      remainingGap,
      monthlyPace,
      years,
    };
  }, [inputs]);

  return (
    <div className="animate-screen-in px-4 pt-4 space-y-4 max-w-3xl mx-auto">
      <SectionHeader
        title="Financial Freedom Planner"
        subtitle="Explore a simplified educational target based on your household expenses and timeline."
      />

      <Card className="space-y-3.5">
        <div className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-xl bg-bg text-primary flex items-center justify-center shrink-0">
            <Calculator className="w-4 h-4" aria-hidden="true" />
          </span>
          <h3 className="text-sm font-bold text-ink">Your Inputs</h3>
        </div>

        <FormField
          id="planner-expenses"
          label="Estimated Monthly Expenses ($)"
          type="text"
          inputMode="decimal"
          value={inputs.monthlyExpenses}
          onChange={(e) => handleChange('monthlyExpenses', e.target.value)}
          placeholder="4000"
          error={parsed.errors.monthlyExpenses}
        />

        <div className="grid grid-cols-2 gap-3">
          <FormField
            id="planner-savings"
            label="Current Savings ($)"
            type="text"
            inputMode="decimal"
            value={inputs.currentSavings}
            onChange={(e) => handleChange('currentSavings', e.target.value)}
            placeholder="25000"
            error={parsed.errors.currentSavings}
          />

          <FormField
            id="planner-years"
            label="Target Timeline (Years)"
            type="text"
            inputMode="numeric"
            value={inputs.years}
            onChange={(e) => handleChange('years', e.target.value)}
            placeholder="15"
            error={parsed.errors.years}
          />
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setInputs(DEFAULT_INPUTS)}
            className="min-h-[40px] px-3 rounded-full text-xs font-semibold text-primary hover:bg-bg inline-flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset defaults</span>
          </button>
        </div>
      </Card>

      {parsed.valid && (
        <Card variant="primary" className="space-y-4">
          <div className="space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-on-primary/80">
              Educational Estimate Only
            </p>
            <p className="text-xs text-on-primary/85">
              Illustrative Target (25× Annual Expenses)
            </p>
            <p className="text-3xl font-bold tracking-tight">
              {formatCurrency(parsed.targetAmount)}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-on-primary/15">
            <div>
              <p className="text-[11px] text-on-primary/80">Remaining Gap</p>
              <p className="text-base font-bold">{formatCurrency(parsed.remainingGap)}</p>
            </div>
            <div>
              <p className="text-[11px] text-on-primary/80">
                {`Monthly Pace (${parsed.years} yrs)`}
              </p>
              <p className="text-base font-bold">{formatCurrency(parsed.monthlyPace)}</p>
            </div>
          </div>
        </Card>
      )}

      <Card className="space-y-3">
        <h3 className="text-sm font-bold text-ink">Assumptions Behind This Estimate</h3>
        <ul className="space-y-1.5 text-xs text-ink-muted leading-relaxed list-disc pl-4">
          <li>
            Uses a simplified 25× annual expenses benchmark (an illustrative 4% annual draw
            for educational comparison).
          </li>
          <li>
            Monthly pace divides the remaining gap evenly across your timeline assuming 0%
            investment growth, with no inflation, tax, or debt adjustments.
          </li>
          <li>
            Actual savings needed depend on your personal goals, market returns, and lifestyle.
          </li>
        </ul>

        <p className="text-[11px] text-ink-muted leading-relaxed pt-1 border-t border-border">
          Educational estimate only — not financial, tax, or investment advice, and does not
          guarantee financial freedom.
        </p>

        <Button fullWidth onClick={onOpenContactSheet}>
          Contact us for details
        </Button>
      </Card>
    </div>
  );
}
