import React, { useState, useId } from 'react';
import { Calculator, DollarSign, Percent, Calendar } from 'lucide-react';

interface MortgageCalculatorProps {
  initialPrice?: number;
}

export const MortgageCalculator: React.FC<MortgageCalculatorProps> = ({
  initialPrice = 550000,
}) => {
  const homePriceId = useId();
  const downPaymentId = useId();
  const interestRateId = useId();
  const loanTermId = useId();
  const propertyTaxId = useId();
  const homeInsuranceId = useId();

  const [homePrice, setHomePrice] = useState<number>(initialPrice);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [loanTermYears, setLoanTermYears] = useState<number>(30);
  const [annualPropertyTax, setAnnualPropertyTax] = useState<number>(Math.round(initialPrice * 0.012));
  const [annualInsurance, setAnnualInsurance] = useState<number>(1800);

  const downPaymentAmount = (homePrice * downPaymentPercent) / 100;
  const loanAmount = homePrice - downPaymentAmount;

  // Monthly mortgage calculation formula: M = P [ i(1 + i)^n ] / [ (1 + i)^n – 1]
  const monthlyInterestRate = interestRate / 100 / 12;
  const numberOfPayments = loanTermYears * 12;

  let monthlyPrincipalAndInterest = 0;
  if (monthlyInterestRate > 0) {
    monthlyPrincipalAndInterest =
      (loanAmount *
        (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments))) /
      (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);
  } else {
    monthlyPrincipalAndInterest = loanAmount / numberOfPayments;
  }

  const monthlyTax = annualPropertyTax / 12;
  const monthlyInsurance = annualInsurance / 12;
  const totalMonthlyPayment = Math.round(monthlyPrincipalAndInterest + monthlyTax + monthlyInsurance);

  return (
    <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-800">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-display text-xl font-bold text-white">Florida Mortgage Estimator</h3>
          <p className="text-xs text-slate-400">Calculate estimated monthly payments for your Central Florida home</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls */}
        <div className="lg:col-span-7 space-y-4">
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1.5">
              <label htmlFor={homePriceId} className="text-slate-300">Home Price</label>
              <span className="text-amber-400 font-mono font-bold">${homePrice.toLocaleString()}</span>
            </div>
            <input
              id={homePriceId}
              type="range"
              min="200000"
              max="1500000"
              step="10000"
              value={homePrice}
              onChange={(e) => {
                const val = Number(e.target.value);
                setHomePrice(val);
                setAnnualPropertyTax(Math.round(val * 0.012));
              }}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <label htmlFor={downPaymentId} className="text-slate-300">Down Payment ({downPaymentPercent}%)</label>
                <span className="text-slate-400 font-mono">${Math.round(downPaymentAmount).toLocaleString()}</span>
              </div>
              <input
                id={downPaymentId}
                type="range"
                min="0"
                max="50"
                step="5"
                value={downPaymentPercent}
                onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <label htmlFor={interestRateId} className="text-slate-300">Interest Rate</label>
                <span className="text-amber-400 font-mono font-bold">{interestRate}%</span>
              </div>
              <input
                id={interestRateId}
                type="range"
                min="3.0"
                max="10.0"
                step="0.1"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div>
              <label htmlFor={loanTermId} className="text-xs text-slate-400 block mb-1">Loan Term</label>
              <select
                id={loanTermId}
                value={loanTermYears}
                onChange={(e) => setLoanTermYears(Number(e.target.value))}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
              >
                <option value="30">30 Years Fixed</option>
                <option value="20">20 Years Fixed</option>
                <option value="15">15 Years Fixed</option>
              </select>
            </div>

            <div>
              <label htmlFor={propertyTaxId} className="text-xs text-slate-400 block mb-1">Annual Taxes</label>
              <input
                id={propertyTaxId}
                type="number"
                value={annualPropertyTax}
                onChange={(e) => setAnnualPropertyTax(Number(e.target.value))}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label htmlFor={homeInsuranceId} className="text-xs text-slate-400 block mb-1">Annual Insurance</label>
              <input
                id={homeInsuranceId}
                type="number"
                value={annualInsurance}
                onChange={(e) => setAnnualInsurance(Number(e.target.value))}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>
          </div>
        </div>

        {/* Payment Summary Display */}
        <div className="lg:col-span-5 bg-slate-950/80 rounded-xl p-5 border border-slate-800 flex flex-col justify-between">
          <div>
            <span className="text-xs uppercase tracking-wider text-slate-400 font-bold block">Estimated Monthly Payment</span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-display text-4xl font-bold text-amber-400">
                ${isNaN(totalMonthlyPayment) ? '0' : totalMonthlyPayment.toLocaleString()}
              </span>
              <span className="text-xs text-slate-400">/ month</span>
            </div>

            {/* Breakdown */}
            <div className="mt-5 space-y-2 text-xs border-t border-slate-800/80 pt-3">
              <div className="flex justify-between text-slate-300">
                <span>Principal & Interest:</span>
                <span className="font-mono font-medium">${Math.round(monthlyPrincipalAndInterest).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Estimated Property Tax:</span>
                <span className="font-mono font-medium">${Math.round(monthlyTax).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Homeowner Insurance:</span>
                <span className="font-mono font-medium">${Math.round(monthlyInsurance).toLocaleString()}</span>
              </div>
            </div>
          </div>

          <p className="text-[10px] text-slate-500 mt-4 leading-tight">
            * Estimated calculation for illustrative purposes only. Does not include HOA fees or private mortgage insurance (PMI).
          </p>
        </div>
      </div>
    </div>
  );
};
