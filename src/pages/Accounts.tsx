import { connectedAccounts, activityLog } from '../data/mockData';

function fmt(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);
}

export default function Accounts() {
  return (
    <div className="px-12 py-8 bg-surface min-h-screen">
      {/* Header */}
      <header className="flex justify-between items-center mb-12">
        <div>
          <p className="text-sm font-bold text-primary uppercase tracking-[0.1em] mb-2">
            Connected Institutions
          </p>
          <h2 className="text-4xl font-extrabold text-on-surface tracking-tight font-headline">
            Accounts & Assets
          </h2>
        </div>
        <button className="bg-gradient-to-br from-[#4285F4] to-[#2771df] text-white px-8 py-4 rounded-full flex items-center gap-3 font-bold shadow-xl shadow-[#4285F4]/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
          <span className="material-symbols-outlined">add</span>
          <span>Link New Institution</span>
        </button>
      </header>

      {/* Stats Strip */}
      <div className="grid grid-cols-3 gap-6 mb-12">
        <div className="bg-surface-container-low p-8 rounded-xl">
          <p className="text-xs text-on-surface-variant font-medium uppercase tracking-wider mb-2">
            Total Net Worth
          </p>
          <p className="text-3xl font-black font-headline text-on-surface">$248,392.12</p>
          <div className="mt-4 flex items-center gap-2 text-secondary font-semibold text-sm">
            <span className="material-symbols-outlined text-sm">trending_up</span>
            <span>+2.4% this month</span>
          </div>
        </div>
        <div className="bg-surface-container-low p-8 rounded-xl">
          <p className="text-xs text-on-surface-variant font-medium uppercase tracking-wider mb-2">
            Liquid Cash
          </p>
          <p className="text-3xl font-black font-headline text-on-surface">$42,105.50</p>
          <div className="mt-4 flex items-center gap-2 text-on-surface-variant font-medium text-sm">
            <span>2 Accounts linked</span>
          </div>
        </div>
        <div className="bg-surface-container-low p-8 rounded-xl">
          <p className="text-xs text-on-surface-variant font-medium uppercase tracking-wider mb-2">
            Total Credit Debt
          </p>
          <p className="text-3xl font-black font-headline text-on-surface">$3,421.10</p>
          <div className="mt-4 flex items-center gap-2 text-error font-semibold text-sm">
            <span className="material-symbols-outlined text-sm">warning</span>
            <span>Next payment in 5 days</span>
          </div>
        </div>
      </div>

      {/* Account Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {connectedAccounts.map((acct) => (
          <div
            key={acct.id}
            className="bg-surface-container-lowest p-8 rounded-lg shadow-sm group hover:shadow-xl hover:shadow-[#191b22]/5 transition-all duration-500 cursor-pointer relative overflow-hidden"
          >
            {/* Corner accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-container/10 rounded-bl-[100%] transition-transform group-hover:scale-110" />

            <div className="flex justify-between items-start mb-8 relative">
              <div className="flex items-center gap-4">
                <div
                  className={`w-14 h-14 rounded-2xl ${acct.accentBg} flex items-center justify-center`}
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white font-black text-sm"
                    style={{ backgroundColor: acct.institutionColor }}
                  >
                    {acct.institutionInitial}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold font-headline text-on-surface">
                    {acct.institution}
                  </h3>
                  <p className="text-sm text-on-surface-variant font-medium">{acct.type}</p>
                </div>
              </div>
              <span className="px-3 py-1 bg-surface-container-high rounded-full text-[10px] font-bold text-on-surface-variant flex items-center gap-1">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    acct.syncStatus === 'pending'
                      ? 'bg-tertiary-fixed-dim animate-pulse'
                      : 'bg-secondary-fixed'
                  }`}
                />
                {acct.syncStatus === 'pending' ? 'PENDING' : 'SYNCED'}
              </span>
            </div>

            <div className="flex justify-between items-end">
              <div>
                <p className="text-xs text-on-surface-variant uppercase tracking-widest mb-1">
                  {acct.balanceLabel}
                </p>
                <p className="text-4xl font-black font-headline text-on-surface">
                  {fmt(acct.balance)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-on-surface-variant mb-1">Last synced: {acct.lastSync}</p>
                <button className="text-primary font-bold text-sm hover:underline">{acct.action}</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <section className="mt-16">
        <div className="flex justify-between items-end mb-8">
          <h3 className="text-2xl font-bold font-headline text-on-surface">Recent Institution Activity</h3>
          <p className="text-primary text-sm font-bold cursor-pointer hover:underline">Full Audit Log</p>
        </div>
        <div className="space-y-4">
          {activityLog.map((item) => (
            <div
              key={item.title}
              className="bg-surface-container-low p-6 rounded-lg flex justify-between items-center group hover:bg-surface-container-high transition-colors"
            >
              <div className="flex items-center gap-6">
                <span className={`material-symbols-outlined ${item.iconColor}`}>{item.icon}</span>
                <div>
                  <p className="text-on-surface font-semibold">{item.title}</p>
                  <p className="text-xs text-on-surface-variant uppercase tracking-wider">{item.subtitle}</p>
                </div>
              </div>
              <p className="text-on-surface-variant text-sm font-medium">{item.time}</p>
              <div className="text-right min-w-[120px]">
                <span className={`text-xs font-bold uppercase tracking-tighter ${item.statusColor}`}>
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Floating Security Badge */}
      <div className="fixed bottom-8 right-8 bg-surface-container-lowest/80 backdrop-blur-md px-6 py-3 rounded-full border border-outline-variant/10 shadow-lg flex items-center gap-3 z-40">
        <span
          className="material-symbols-outlined text-secondary text-lg"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          verified_user
        </span>
        <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.15em]">
          AES-256 Encrypted Connection
        </span>
      </div>
    </div>
  );
}
