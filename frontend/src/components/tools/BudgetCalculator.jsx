import { useState } from 'react';

const REGIONS = ['Accra', 'Kumasi', 'Takoradi', 'Tamale', 'Cape Coast'];

const RENT_ESTIMATES = {
  Accra:        { low: 800,  mid: 1800, high: 4000 },
  Kumasi:       { low: 500,  mid: 1100, high: 2500 },
  Takoradi:     { low: 450,  mid: 1000, high: 2200 },
  Tamale:       { low: 300,  mid: 700,  high: 1500 },
  'Cape Coast': { low: 350,  mid: 800,  high: 1800 },
};

function getRentTier(income) {
  if (income < 2000) return 'low';
  if (income < 6000) return 'mid';
  return 'high';
}

function formatGHS(amount) {
  return `GH₵ ${amount.toLocaleString('en-GH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function Row({ label, value, valueClass = 'text-gray-800' }) {
  return (
    <div className="flex justify-between items-center text-sm">
      <span className="text-gray-600">{label}</span>
      <span className={`font-semibold ${valueClass}`}>{formatGHS(value)}</span>
    </div>
  );
}

export default function BudgetCalculator({ onClose }) {
  const [income, setIncome] = useState('');
  const [region, setRegion] = useState('Accra');
  const [result, setResult] = useState(null);

  function calculate() {
    const monthly = parseFloat(income);
    if (!monthly || monthly <= 0) return;

    // core 50 / 30 / 20 split — all derived from monthly
    const needs   = monthly * 0.50;
    const wants   = monthly * 0.30;
    const savings = monthly * 0.20;

    // needs sub-items — must sum to `needs`
    const rent      = needs * 0.40;   // 40% of needs
    const food      = needs * 0.30;   // 30% of needs
    const transport = needs * 0.15;   // 15% of needs
    const utilities = needs * 0.10;   // 10% of needs
    const otherNeeds = needs * 0.05;  // 5%  of needs

    // wants sub-items — must sum to `wants`
    const entertainment = wants * 0.40;
    const clothing      = wants * 0.35;
    const airtime       = wants * 0.25;

    // savings sub-items — must sum to `savings`
    const momo      = savings * 0.50;
    const bank      = savings * 0.30;
    const emergency = savings * 0.20;

    // rent reference estimate for the region (shown as guidance, not calculation)
    const tier = getRentTier(monthly);
    const rentEstimate = RENT_ESTIMATES[region][tier];

    setResult({
      monthly, needs, wants, savings,
      rent, food, transport, utilities, otherNeeds,
      entertainment, clothing, airtime,
      momo, bank, emergency,
      rentEstimate,
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="relative flex flex-col w-[480px] max-h-[90vh] rounded-2xl bg-[#dde3f5] shadow-2xl overflow-hidden">

        {/* header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-indigo-200">
          <div>
            <h2 className="text-base font-bold text-indigo-900">Budget Calculator</h2>
            <p className="text-xs text-indigo-500">50 / 30 / 20 rule — adapted for Ghana</p>
          </div>
          <button onClick={onClose} className="text-indigo-400 hover:text-indigo-700 transition">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-4">

          {/* inputs */}
          <div className="flex flex-col gap-3">
            <div>
              <label className="text-xs font-semibold text-indigo-700 mb-1 block">Monthly Income (GH₵)</label>
              <input
                type="number"
                value={income}
                onChange={(e) => { setIncome(e.target.value); setResult(null); }}
                placeholder="e.g. 3000"
                className="w-full rounded-xl border border-indigo-200 bg-white/70 px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-indigo-400"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-indigo-700 mb-1 block">Your Region</label>
              <select
                value={region}
                onChange={(e) => { setRegion(e.target.value); setResult(null); }}
                className="w-full rounded-xl border border-indigo-200 bg-white/70 px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-indigo-400"
              >
                {REGIONS.map((r) => <option key={r}>{r}</option>)}
              </select>
            </div>
            <button
              onClick={calculate}
              className="w-full rounded-xl bg-indigo-500 py-2.5 text-sm font-semibold text-white hover:bg-indigo-600 transition"
            >
              Calculate My Budget
            </button>
          </div>

          {/* results */}
          {result && (
            <div className="flex flex-col gap-3">

              {/* summary pills */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'Needs (50%)',   value: result.needs,   color: 'bg-indigo-100 text-indigo-700' },
                  { label: 'Wants (30%)',   value: result.wants,   color: 'bg-purple-100 text-purple-700' },
                  { label: 'Savings (20%)', value: result.savings, color: 'bg-green-100 text-green-700' },
                ].map((item) => (
                  <div key={item.label} className={`rounded-xl px-3 py-3 text-center ${item.color}`}>
                    <p className="text-xs font-medium opacity-75">{item.label}</p>
                    <p className="text-sm font-bold mt-0.5">{formatGHS(item.value)}</p>
                  </div>
                ))}
              </div>

              {/* needs breakdown */}
              <div className="rounded-xl bg-white/60 px-4 py-4 flex flex-col gap-2">
                <div className="flex justify-between items-center mb-1">
                  <p className="text-xs font-bold text-indigo-700 uppercase tracking-wide">Needs Breakdown</p>
                  <p className="text-xs font-bold text-indigo-700">{formatGHS(result.needs)}</p>
                </div>
                <Row label="🏠 Rent (40%)"                   value={result.rent} />
                <Row label="🍲 Food & Groceries (30%)"       value={result.food} />
                <Row label="🚌 Transport — trotro/Uber (15%)" value={result.transport} />
                <Row label="💡 Utilities — ECG + Water (10%)" value={result.utilities} />
                <Row label="📦 Other Needs (5%)"             value={result.otherNeeds} />
                <div className="mt-1 rounded-lg bg-indigo-50 px-3 py-2 text-xs text-indigo-500">
                  💡 Average {region} rent estimate: <strong>{formatGHS(result.rentEstimate)}</strong> — adjust your actual rent within your needs budget.
                </div>
              </div>

              {/* wants */}
              <div className="rounded-xl bg-white/60 px-4 py-4 flex flex-col gap-2">
                <div className="flex justify-between items-center mb-1">
                  <p className="text-xs font-bold text-purple-700 uppercase tracking-wide">Wants Breakdown</p>
                  <p className="text-xs font-bold text-purple-700">{formatGHS(result.wants)}</p>
                </div>
                <Row label="🎉 Entertainment & Eating out (40%)" value={result.entertainment} />
                <Row label="👗 Clothing & Personal care (35%)"   value={result.clothing} />
                <Row label="📱 Airtime & Data (25%)"             value={result.airtime} />
              </div>

              {/* savings */}
              <div className="rounded-xl bg-green-50 border border-green-200 px-4 py-4 flex flex-col gap-2">
                <div className="flex justify-between items-center mb-1">
                  <p className="text-xs font-bold text-green-700 uppercase tracking-wide">Savings Breakdown</p>
                  <p className="text-xs font-bold text-green-700">{formatGHS(result.savings)}</p>
                </div>
                <Row label="📲 Mobile Money — MoMo (50%)" value={result.momo}      valueClass="text-green-700" />
                <Row label="🏦 Bank / Susu savings (30%)" value={result.bank}      valueClass="text-green-700" />
                <Row label="🚨 Emergency fund (20%)"      value={result.emergency} valueClass="text-green-700" />
              </div>

              <p className="text-xs text-indigo-400 text-center">
                All figures are based on your income of {formatGHS(result.monthly)} per month.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
