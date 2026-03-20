import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { netWorthHistory, recentTransactions, upcomingBills, budgetGroups } from '../data/mockData';
import ProgressBar from '../components/ui/ProgressBar';

function fmt(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Math.abs(n));
}

export default function Dashboard() {
  return (
    <div className="antialiased selection:bg-primary/10">
      {/* Top Bar */}
      <header className="flex justify-between items-center w-full px-12 py-4 h-20 bg-surface sticky top-0 z-40">
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400">search</span>
          <input
            className="pl-12 pr-6 py-3 bg-surface-container-low border-none rounded-full w-96 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            placeholder="Search transactions or assets..."
          />
        </div>
        <div className="flex items-center gap-6">
          <button className="p-2 text-slate-500 hover:bg-surface-container-low rounded-full transition-colors">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="p-2 text-slate-500 hover:bg-surface-container-low rounded-full transition-colors">
            <span className="material-symbols-outlined">help_outline</span>
          </button>
          <div className="h-10 w-10 rounded-full bg-primary-container flex items-center justify-center text-white font-bold text-sm">
            AB
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
      <div className="px-12 py-8 max-w-7xl mx-auto space-y-10">
        {/* Hero Bento Grid */}
        <div className="grid grid-cols-12 gap-6">
          {/* Net Worth Hero Card */}
          <div className="col-span-8 bg-surface-container-lowest p-10 rounded-xl shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[400px]">
            <div className="relative z-10">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary/60 font-headline mb-2 block">
                Total Net Worth
              </span>
              <h2 className="text-6xl font-extrabold text-on-background font-headline tracking-tight">
                $842,592.12
              </h2>
              <div className="flex items-center gap-2 mt-4 text-secondary font-bold text-sm bg-secondary-container/30 w-fit px-3 py-1 rounded-full">
                <span className="material-symbols-outlined text-sm">trending_up</span>
                <span>+12.4% this month</span>
              </div>
            </div>

            {/* Line Chart */}
            <div className="absolute bottom-0 left-0 w-full h-48 opacity-40 pointer-events-none">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={netWorthHistory} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4285F4" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#4285F4" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#4285F4"
                    strokeWidth={4}
                    dot={false}
                    strokeLinecap="round"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="relative z-10 flex gap-4 mt-auto">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Invested</span>
                <span className="text-lg font-bold font-headline">$612,400</span>
              </div>
              <div className="w-px bg-slate-100 h-8 self-center" />
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Cash</span>
                <span className="text-lg font-bold font-headline">$230,192</span>
              </div>
            </div>
          </div>

          {/* Connected Accounts */}
          <div className="col-span-4 space-y-4">
            <div className="bg-surface-container-low p-6 rounded-xl space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="font-bold font-headline text-on-background">Connected Institutions</h3>
                <span className="material-symbols-outlined text-slate-400 text-sm">more_horiz</span>
              </div>
              <div className="space-y-4">
                {[
                  { name: 'Chase Sapphire', sub: 'Checking ••4291', color: '#0067b1', initial: 'C', balance: '$12,450.00' },
                  { name: 'Robinhood', sub: 'Brokerage ••9102', color: '#00c805', initial: 'R', balance: '$542,001.12' },
                  { name: 'SoFi High Yield', sub: 'Savings ••0034', color: '#0052ff', initial: 'S', balance: '$217,742.00' },
                ].map((acct) => (
                  <div key={acct.name} className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div
                        className="h-10 w-10 rounded-full flex items-center justify-center text-white font-black text-xs"
                        style={{ backgroundColor: acct.color }}
                      >
                        {acct.initial}
                      </div>
                      <div>
                        <p className="text-sm font-bold">{acct.name}</p>
                        <p className="text-[10px] text-slate-400 font-medium tracking-tight">{acct.sub}</p>
                      </div>
                    </div>
                    <span className="text-sm font-bold font-headline">{acct.balance}</span>
                  </div>
                ))}
              </div>
              <button className="w-full py-3 text-xs font-bold text-primary bg-primary/5 rounded-full hover:bg-primary/10 transition-colors">
                View All Accounts
              </button>
            </div>
          </div>
        </div>

        {/* Lower Grid */}
        <div className="grid grid-cols-12 gap-8">
          {/* Recent Transactions */}
          <div className="col-span-7">
            <div className="flex justify-between items-end mb-6">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-1 block">Activity</span>
                <h3 className="text-2xl font-extrabold font-headline text-on-background">Recent Transactions</h3>
              </div>
              <button className="text-sm font-bold text-primary flex items-center gap-1 group">
                Full Statement
                <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
            </div>
            <div className="space-y-4">
              {recentTransactions.slice(0, 3).map((tx) => (
                <div
                  key={tx.id}
                  className="group bg-surface-container-low hover:bg-surface-container-high transition-all p-5 rounded-xl flex items-center justify-between"
                >
                  <div className="flex items-center gap-5">
                    <div className={`h-12 w-12 rounded-xl bg-white shadow-sm flex items-center justify-center ${tx.iconColor}`}>
                      <span className="material-symbols-outlined">{tx.icon}</span>
                    </div>
                    <div>
                      <p className="font-bold text-on-background">{tx.merchant}</p>
                      <p className="text-xs text-slate-500 font-medium">{tx.description} • {tx.dateLabel}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold font-headline ${tx.amount > 0 ? 'text-secondary' : 'text-on-background'}`}>
                      {tx.amount > 0 ? '+' : '-'}{fmt(tx.amount)}
                    </p>
                    {tx.status === 'pending' ? (
                      <div className="flex items-center justify-end gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-tertiary-fixed-dim shadow-[0_0_8px_#fbbc06]" />
                        <p className="text-[10px] text-tertiary-container font-bold uppercase tracking-wider">Pending</p>
                      </div>
                    ) : (
                      <p className={`text-[10px] font-bold uppercase tracking-wider ${tx.status === 'received' ? 'text-secondary' : 'text-secondary'}`}>
                        {tx.status === 'received' ? 'Received' : 'Confirmed'}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bills & Budget Sidebar */}
          <div className="col-span-5 space-y-8">
            {/* Upcoming Bills */}
            <section>
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-bold font-headline">Upcoming Bills</h4>
                <span className="text-[10px] font-bold bg-error-container text-on-error-container px-2 py-0.5 rounded-full">
                  $2,410 due this week
                </span>
              </div>
              <div className="bg-surface-container-lowest rounded-xl p-2 shadow-sm">
                {upcomingBills.map((bill, i) => (
                  <div
                    key={bill.name}
                    className={`p-4 flex items-center justify-between ${i < upcomingBills.length - 1 ? 'border-b border-slate-50' : ''}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg ${bill.bgColor} flex items-center justify-center text-white text-[10px] font-bold`}>
                        {bill.initial}
                      </div>
                      <div>
                        <p className="text-xs font-bold">{bill.name}</p>
                        <p className={`text-[10px] ${bill.dueLabelColor}`}>{bill.dueLabel}</p>
                      </div>
                    </div>
                    <p className="text-xs font-bold">{fmt(bill.amount)}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Budget Groups */}
            <section>
              <h4 className="font-bold font-headline mb-4">Budget Groups</h4>
              <div className="space-y-4">
                {budgetGroups.map((bg) => {
                  const isOver = bg.status === 'over-budget';
                  return (
                    <div
                      key={bg.id}
                      className={`p-5 rounded-xl ${isOver ? 'bg-error-container/20' : 'bg-surface-container-low'}`}
                    >
                      <div className="flex justify-between items-center mb-3">
                        <span className={`text-xs font-bold ${isOver ? 'text-error' : 'text-on-background'}`}>
                          {bg.name}
                        </span>
                        <span className={`text-xs font-bold ${isOver ? 'text-error' : 'text-on-background'}`}>
                          {fmt(bg.spent)} / {fmt(bg.limit)}
                        </span>
                      </div>
                      <ProgressBar
                        value={bg.spent}
                        max={bg.limit}
                        color={isOver ? 'bg-error' : bg.status === 'at-limit' ? 'bg-secondary' : 'bg-primary'}
                        height="h-2"
                      />
                    </div>
                  );
                })}
                <div className="bg-surface-container-low p-5 rounded-xl">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-bold text-on-background">Rent & Utilities</span>
                    <span className="text-xs font-bold text-on-background">$3,200 / $3,200</span>
                  </div>
                  <ProgressBar value={3200} max={3200} color="bg-secondary" height="h-2" />
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
