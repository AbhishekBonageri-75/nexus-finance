import { recentTransactions, spendingVelocity } from '../data/mockData';

function fmt(n: number) {
  const s = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Math.abs(n));
  return n > 0 ? `+${s}` : `-${s}`;
}

export default function Transactions() {
  return (
    <div className="min-h-screen bg-surface text-on-surface">
      {/* Top Nav */}
      <header className="flex justify-between items-center w-full px-12 py-4 h-24 bg-surface z-40 sticky top-0">
        <div className="flex items-center gap-8 w-1/2">
          <div className="relative w-full max-w-md">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
            <input
              className="w-full bg-surface-container-low border-none rounded-full py-3 pl-12 pr-6 focus:outline-none focus:ring-2 focus:ring-primary/20 text-on-surface placeholder:text-outline-variant transition-all"
              placeholder="Search transactions, merchants, or amounts..."
            />
          </div>
        </div>
        <div className="flex items-center gap-6">
          <button className="p-3 rounded-full hover:bg-surface-container-low transition-colors text-on-surface-variant relative">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-3 right-3 w-2 h-2 bg-error rounded-full border-2 border-surface" />
          </button>
          <button className="bg-primary text-white px-6 py-2.5 rounded-full font-bold text-sm hover:scale-[0.98] active:opacity-80 transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">add</span>
            Add Transaction
          </button>
          <div className="h-10 w-10 rounded-full bg-primary-container flex items-center justify-center text-white font-bold text-sm">
            AB
          </div>
        </div>
      </header>

      <div className="px-12 pb-12">
        {/* Hero Title */}
        <div className="mb-10 flex flex-col items-start gap-1">
          <p className="text-primary font-bold tracking-widest text-[10px] uppercase font-headline">
            Financial Activity
          </p>
          <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">
            Transaction Ledger
          </h2>
        </div>

        {/* Filter Bar */}
        <div className="bg-surface-container-low p-2 rounded-xl mb-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button className="bg-surface-container-lowest px-6 py-3 rounded-lg shadow-sm font-semibold text-sm flex items-center gap-2 text-on-surface hover:bg-white transition-colors">
              <span className="material-symbols-outlined text-lg">calendar_month</span>
              Last 30 Days
              <span className="material-symbols-outlined text-sm ml-2">keyboard_arrow_down</span>
            </button>
            <button className="px-6 py-3 rounded-lg font-semibold text-sm flex items-center gap-2 text-on-surface-variant hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined text-lg">account_balance_wallet</span>
              All Accounts
              <span className="material-symbols-outlined text-sm ml-2">keyboard_arrow_down</span>
            </button>
            <button className="px-6 py-3 rounded-lg font-semibold text-sm flex items-center gap-2 text-on-surface-variant hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined text-lg">category</span>
              Categories
              <span className="material-symbols-outlined text-sm ml-2">keyboard_arrow_down</span>
            </button>
          </div>
          <div className="flex items-center gap-2 mr-2">
            <button className="p-3 text-on-surface-variant hover:text-primary transition-colors">
              <span className="material-symbols-outlined">ios_share</span>
            </button>
            <button className="p-3 text-on-surface-variant hover:text-primary transition-colors">
              <span className="material-symbols-outlined">print</span>
            </button>
            <button className="bg-on-surface text-surface-container-lowest px-6 py-3 rounded-lg font-bold text-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">filter_list</span>
              Advanced Filters
            </button>
          </div>
        </div>

        {/* Ledger Table */}
        <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-outline-variant/10">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low/50">
                {['Date', 'Description', 'Category', 'Institution / Account', 'Amount'].map((h, i) => (
                  <th
                    key={h}
                    className={`px-8 py-5 text-[11px] font-bold text-slate-500 uppercase tracking-widest font-headline ${i === 4 ? 'text-right' : ''}`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {recentTransactions.map((tx) => (
                <tr
                  key={tx.id}
                  className="hover:bg-surface-container-low transition-colors group cursor-pointer"
                >
                  <td className="px-8 py-6">
                    <span className="text-sm font-bold text-on-surface block">{tx.date}</span>
                    <span className="text-[10px] text-slate-400 font-semibold uppercase">{tx.dateLabel}</span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center ${tx.iconColor}`}>
                        <span className="material-symbols-outlined text-lg">{tx.icon}</span>
                      </div>
                      <div>
                        <span className="text-sm font-bold text-on-surface block">{tx.merchant}</span>
                        <span className="text-xs text-slate-500 font-medium italic">{tx.description}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 rounded-full ${tx.categoryBg} ${tx.categoryText} text-[11px] font-bold uppercase tracking-wider`}>
                      {tx.category}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-slate-400">{tx.accountIcon}</span>
                      <span className="text-sm font-semibold text-on-surface-variant">{tx.account}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <span className={`text-sm font-black font-headline ${tx.amount > 0 ? 'text-secondary' : 'text-on-surface'}`}>
                      {fmt(tx.amount)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="bg-surface-container-low/30 px-8 py-4 flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
              Showing 1–{recentTransactions.length} of 1,284 Transactions
            </p>
            <div className="flex items-center gap-4">
              <button
                className="p-2 rounded-full border border-outline-variant/20 hover:bg-surface transition-colors disabled:opacity-50"
                disabled
              >
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <div className="flex gap-1">
                <button className="w-8 h-8 rounded-lg bg-primary text-white text-xs font-bold">1</button>
                {[2, 3].map((p) => (
                  <button
                    key={p}
                    className="w-8 h-8 rounded-lg hover:bg-surface-container-low text-on-surface-variant text-xs font-bold transition-colors"
                  >
                    {p}
                  </button>
                ))}
                <span className="px-2 text-on-surface-variant">...</span>
                <button className="w-8 h-8 rounded-lg hover:bg-surface-container-low text-on-surface-variant text-xs font-bold transition-colors">
                  26
                </button>
              </div>
              <button className="p-2 rounded-full border border-outline-variant/20 hover:bg-surface transition-colors">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bento Metrics */}
        <div className="mt-12 grid grid-cols-4 gap-6">
          <div className="col-span-1 bg-surface-container-low p-8 rounded-xl flex flex-col justify-between aspect-square">
            <p className="text-[10px] font-bold text-primary uppercase tracking-widest font-headline">Total Spend</p>
            <div>
              <h3 className="text-3xl font-black font-headline text-on-surface">$3,492.20</h3>
              <p className="text-xs text-error font-bold flex items-center gap-1 mt-2">
                <span className="material-symbols-outlined text-sm">trending_up</span>
                +12% vs Last Month
              </p>
            </div>
          </div>
          <div className="col-span-1 bg-surface-container-low p-8 rounded-xl flex flex-col justify-between aspect-square">
            <p className="text-[10px] font-bold text-secondary uppercase tracking-widest font-headline">Total Income</p>
            <div>
              <h3 className="text-3xl font-black font-headline text-on-surface">$9,120.00</h3>
              <p className="text-xs text-secondary font-bold flex items-center gap-1 mt-2">
                <span className="material-symbols-outlined text-sm">trending_up</span>
                +4% vs Last Month
              </p>
            </div>
          </div>
          <div className="col-span-2 bg-surface-container-lowest border border-outline-variant/10 p-8 rounded-xl flex flex-col">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-headline">
                  Spending Velocity
                </p>
                <h3 className="text-xl font-bold font-headline text-on-surface mt-1">Steady Pattern</h3>
              </div>
              <span className="material-symbols-outlined text-primary">analytics</span>
            </div>
            <div className="mt-auto h-24 flex items-end gap-2">
              {spendingVelocity.map((v, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-t-full transition-all hover:bg-primary/20 ${i === spendingVelocity.length - 1 ? 'bg-primary/20 animate-pulse' : 'bg-primary/10'}`}
                  style={{ height: `${v}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
