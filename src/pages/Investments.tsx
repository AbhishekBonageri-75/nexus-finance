import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { holdings, institutionChips, portfolioHistory } from '../data/mockData';

function fmt(n: number, signed = false) {
  const s = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Math.abs(n));
  if (signed) return n >= 0 ? `+${s}` : `-${s}`;
  return s;
}

const allocationData = [
  { name: 'Equities', value: 65, color: '#4285F4' },
  { name: 'Crypto', value: 20, color: '#89fa9b' },
  { name: 'Cash', value: 15, color: '#fbbc06' },
];

export default function Investments() {
  return (
    <div className="min-h-screen bg-surface text-on-surface">
      {/* Top Bar */}
      <header className="flex justify-between items-center w-full px-12 py-4 h-20 bg-surface sticky top-0 z-40">
        <div className="flex items-center gap-8">
          <h1 className="font-headline font-extrabold text-2xl text-on-background tracking-tight">
            Investment Portfolio
          </h1>
          <div className="flex items-center bg-surface-container-low rounded-full px-4 py-2 w-80">
            <span className="material-symbols-outlined text-outline">search</span>
            <input
              className="bg-transparent border-none focus:outline-none text-sm w-full font-medium ml-2"
              placeholder="Search assets..."
            />
          </div>
        </div>
        <div className="flex items-center gap-6">
          <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors">
            <span className="material-symbols-outlined text-on-surface-variant">notifications</span>
          </button>
          <button className="flex items-center gap-2 bg-primary-container text-on-primary-container px-6 py-2.5 rounded-full font-bold text-sm shadow-sm hover:scale-[0.98] transition-all">
            <span className="material-symbols-outlined text-sm">add</span>
            Add Transaction
          </button>
          <div className="h-10 w-10 rounded-full bg-primary-container flex items-center justify-center text-white font-bold text-sm">
            AB
          </div>
        </div>
      </header>

      <div className="px-12 py-8">
        {/* Hero Stats Bento */}
        <div className="grid grid-cols-12 gap-6 mb-10">
          {/* Portfolio Value Card */}
          <div className="col-span-8 bg-surface-container-low rounded-xl p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-outline mb-2 block">
                Total Portfolio Value
              </span>
              <div className="flex items-baseline gap-4">
                <h2 className="text-6xl font-black font-headline tracking-tighter text-on-background">
                  $248,592.14
                </h2>
                <span className="px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-sm font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">arrow_upward</span>
                  12.4%
                </span>
              </div>
            </div>
            <div className="mt-12 h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={portfolioHistory} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="portGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4285F4" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="#4285F4" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 10, fontWeight: 700, fill: '#727785' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(v) => [fmt(Number(v)), 'Value']}
                    contentStyle={{ borderRadius: '1rem', border: 'none', background: '#fff', boxShadow: '0 4px 20px rgba(25,27,34,0.08)' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#4285F4"
                    strokeWidth={4}
                    dot={{ r: 6, fill: '#4285F4' }}
                    strokeLinecap="round"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Asset Allocation Donut */}
          <div className="col-span-4 bg-surface-container-highest rounded-xl p-8 flex flex-col">
            <span className="text-xs font-bold uppercase tracking-widest text-outline mb-6 block">
              Asset Allocation
            </span>
            <div className="relative w-48 h-48 mx-auto mb-8">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={allocationData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={72}
                    dataKey="value"
                    strokeWidth={0}
                    paddingAngle={3}
                  >
                    {allocationData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-black font-headline">14</span>
                <span className="text-[10px] font-bold text-outline uppercase tracking-widest">Assets</span>
              </div>
            </div>
            <div className="space-y-4">
              {allocationData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm font-semibold">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Institution Chips */}
        <div className="flex gap-4 mb-8 flex-wrap">
          {institutionChips.map((chip) => (
            <button
              key={chip.name}
              className="bg-surface-container-lowest border border-primary/10 shadow-sm px-6 py-3 rounded-full flex items-center gap-3 hover:bg-surface-container-low transition-colors"
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-white font-black text-xs"
                style={{ backgroundColor: chip.color }}
              >
                {chip.initial}
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-on-surface">{chip.name}</div>
                <div className="text-[10px] text-outline">{fmt(chip.value)}</div>
              </div>
            </button>
          ))}
          <button className="border border-outline-variant/50 border-dashed px-6 py-3 rounded-full flex items-center gap-3 text-outline hover:text-primary hover:border-primary transition-all">
            <span className="material-symbols-outlined text-sm">add_circle</span>
            <span className="text-xs font-bold">Add Connection</span>
          </button>
        </div>

        {/* Holdings Table */}
        <div className="bg-surface-container-lowest rounded-xl p-8 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold font-headline">Individual Holdings</h3>
            <div className="flex gap-2">
              <button className="px-4 py-2 rounded-lg bg-surface-container text-xs font-bold hover:bg-surface-container-high transition-colors">
                Export CSV
              </button>
              <button className="px-4 py-2 rounded-lg bg-surface-container text-xs font-bold hover:bg-surface-container-high transition-colors flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">filter_list</span>
                Filter
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] uppercase tracking-widest text-outline border-b border-outline-variant/10">
                  <th className="pb-4 font-bold">Asset / Ticker</th>
                  <th className="pb-4 font-bold">Institution</th>
                  <th className="pb-4 font-bold text-right">Shares</th>
                  <th className="pb-4 font-bold text-right">Avg Price</th>
                  <th className="pb-4 font-bold text-right">Cur Price</th>
                  <th className="pb-4 font-bold text-right">Total Value</th>
                  <th className="pb-4 font-bold text-right">Gain / Loss</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/5">
                {holdings.map((h) => (
                  <tr key={h.id} className="hover:bg-surface-container-low transition-colors group">
                    <td className="py-5">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full ${h.iconBg} flex items-center justify-center overflow-hidden`}>
                          <span className="text-xs font-black text-on-surface">{h.ticker.slice(0, 2)}</span>
                        </div>
                        <div>
                          <div className="font-bold text-sm">{h.name}</div>
                          <div className="text-[10px] text-outline">{h.ticker}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-5">
                      <span className="text-xs font-medium px-3 py-1 bg-surface-container rounded-full">
                        {h.institution}
                      </span>
                    </td>
                    <td className="py-5 text-right font-semibold text-sm">{h.shares}</td>
                    <td className="py-5 text-right font-semibold text-sm">{fmt(h.avgPrice)}</td>
                    <td className="py-5 text-right font-semibold text-sm">{fmt(h.curPrice)}</td>
                    <td className="py-5 text-right font-bold text-sm">{fmt(h.totalValue)}</td>
                    <td className="py-5 text-right">
                      <span className={`font-bold text-sm ${h.gainLoss >= 0 ? 'text-secondary' : 'text-error'}`}>
                        {fmt(h.gainLoss, true)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Meta */}
        <div className="mt-12 flex justify-between items-center px-4">
          <div className="flex items-center gap-2 text-outline text-[10px] uppercase font-bold tracking-widest">
            <span className="w-2 h-2 rounded-full bg-secondary block" />
            Live Sync Enabled
          </div>
          <div className="text-outline text-xs italic">
            Market data delayed by 15 mins. Nexus editorial intelligence curated for you.
          </div>
        </div>
      </div>
    </div>
  );
}
