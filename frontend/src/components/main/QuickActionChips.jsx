const chips = [
  { label: 'Inflation', icon: '📈' },
  { label: 'Exchange Rate', icon: '💱' },
  { label: 'Savings', icon: '🏦' },
  { label: 'Budget Tips', icon: '💡' },
  { label: 'GDP', icon: '🌍' },
  { label: 'Interest Rates', icon: '📊' },
  { label: 'Mobile Money', icon: '📱' },
  { label: 'Import & Export', icon: '🚢' },
];

export default function QuickActionChips({ onSelect }) {
  return (
    <div className="px-6 pb-2 flex gap-2 overflow-x-auto scrollbar-hide">
      {chips.map((chip) => (
        <button
          key={chip.label}
          onClick={() => onSelect(`Explain ${chip.label} in Ghana`)}
          className="flex items-center gap-1.5 rounded-full border border-indigo-200 bg-white/60 px-3 py-1.5 text-xs text-gray-700 hover:bg-indigo-100 transition whitespace-nowrap flex-shrink-0"
        >
          <span>{chip.icon}</span>
          {chip.label}
        </button>
      ))}
    </div>
  );
}
