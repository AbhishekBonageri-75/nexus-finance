import { subscriptions, upcomingCharges } from '../data/mockData';

function fmt(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);
}

const subIcons: Record<string, string> = {
  'Netflix Premium': '🎬',
  'Spotify Family': '🎵',
  'ChatGPT Plus': '🤖',
  'Equinox Fitness Club': '🏋️',
  'Adobe Creative Cloud': '🎨',
  'Peloton App': '🚴',
};

export default function Subscriptions() {
  return (
    <div className="min-h-screen bg-surface text-on-surface">
      {/* Top App Bar */}
      <header className="flex justify-between items-center w-full px-12 py-4 h-20 sticky top-0 bg-surface z-40">
        <div className="flex items-center gap-4">
          <h2 className="font-headline font-bold text-2xl text-on-background">Subscriptions</h2>
        </div>
        <div className="flex items-center gap-6">
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 material-symbols-outlined">search</span>
            <input
              className="bg-surface-container-low border-none rounded-full pl-12 pr-6 py-2.5 w-80 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              placeholder="Search recurring payments..."
            />
          </div>
          <button className="p-2.5 rounded-full hover:bg-surface-container-high transition-colors text-on-surface-variant">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="bg-primary text-white rounded-full px-6 py-2.5 font-bold text-sm shadow-md shadow-primary/10 hover:scale-[0.98] transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">add</span>
            Add Subscription
          </button>
          <div className="h-10 w-10 rounded-full bg-primary-container flex items-center justify-center text-white font-bold text-sm">
            AB
          </div>
        </div>
      </header>

      <div className="px-12 py-8 max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Monthly Commitment Gradient Card */}
          <div className="md:col-span-2 bg-gradient-to-br from-primary to-primary-container rounded-xl p-10 text-white relative overflow-hidden shadow-xl">
            <div className="relative z-10">
              <span className="text-xs font-bold uppercase tracking-widest text-primary-fixed opacity-90 font-headline">
                Monthly Commitment
              </span>
              <div className="flex items-baseline gap-2 mt-2">
                <h3 className="text-6xl font-extrabold font-headline">$482.50</h3>
                <span className="text-xl text-primary-fixed/80">/ month</span>
              </div>
              <p className="mt-4 text-primary-fixed max-w-md font-medium">
                You have <span className="text-white font-bold">14 active subscriptions</span>.
                Your spending is 4% lower than last month. Great job!
              </p>
              <div className="flex gap-4 mt-8">
                <button className="bg-white/10 backdrop-blur-md text-white px-6 py-3 rounded-full font-bold hover:bg-white/20 transition-all text-sm">
                  View Full Analytics
                </button>
                <button className="bg-secondary-fixed text-on-secondary-fixed px-6 py-3 rounded-full font-bold hover:opacity-90 transition-all text-sm">
                  Optimize Spending
                </button>
              </div>
            </div>
            <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          </div>

          {/* Upcoming Charges */}
          <div className="bg-surface-container-low rounded-xl p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant/60 font-headline">
                Upcoming Charges
              </span>
              <div className="mt-6 space-y-5">
                {upcomingCharges.map((charge) => (
                  <div key={charge.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-2 h-2 rounded-full ${charge.pending ? 'bg-tertiary-fixed-dim shadow-[0_0_8px_rgba(251,188,6,0.5)]' : 'bg-slate-300'}`}
                      />
                      <span className="font-semibold text-sm">{charge.name}</span>
                    </div>
                    <span className="text-sm font-bold">{fmt(charge.amount)}</span>
                  </div>
                ))}
              </div>
            </div>
            <button className="w-full text-primary font-bold text-sm text-center pt-4 mt-4 border-t border-slate-200/50">
              View Calendar
            </button>
          </div>
        </section>

        {/* Active Subscriptions List */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h4 className="text-xl font-bold font-headline">Active Subscriptions</h4>
            <div className="flex gap-3">
              <button className="bg-surface-container-high px-4 py-2 rounded-full text-xs font-bold text-on-surface-variant flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">filter_list</span>
                Filter
              </button>
              <button className="bg-surface-container-high px-4 py-2 rounded-full text-xs font-bold text-on-surface-variant flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">sort</span>
                Latest
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {subscriptions.map((sub) => (
              <div
                key={sub.id}
                className="bg-surface-container-lowest hover:bg-surface-container-low transition-all p-5 rounded-xl flex items-center group"
              >
                <div className={`w-14 h-14 rounded-lg ${sub.iconBg} flex items-center justify-center mr-6 text-2xl`}>
                  {subIcons[sub.name] ?? '📦'}
                </div>
                <div className="flex-1">
                  <h5 className="text-base font-bold text-on-surface">{sub.name}</h5>
                  <p className="text-sm text-on-surface-variant">
                    {sub.category} • Next bill {sub.nextBill}
                  </p>
                </div>
                <div className="text-right mr-12">
                  <p className="text-lg font-extrabold font-headline">{fmt(sub.amount)}</p>
                  <p className="text-xs text-on-surface-variant font-medium uppercase tracking-tight">
                    {sub.billingCycle}
                  </p>
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all">
                  <button className="bg-surface-container-high hover:bg-primary/10 hover:text-primary p-3 rounded-full text-on-surface-variant transition-all">
                    <span className="material-symbols-outlined text-xl">track_changes</span>
                  </button>
                  <button className="bg-surface-container-high hover:bg-error/10 hover:text-error p-3 rounded-full text-on-surface-variant transition-all">
                    <span className="material-symbols-outlined text-xl">flag</span>
                  </button>
                  <button className="bg-surface-container-high hover:bg-primary/10 hover:text-primary p-3 rounded-full text-on-surface-variant transition-all">
                    <span className="material-symbols-outlined text-xl">edit</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Deep Scan CTA */}
          <div className="mt-10 p-8 border-2 border-dashed border-outline-variant/30 rounded-xl flex flex-col items-center justify-center text-center">
            <span className="material-symbols-outlined text-4xl text-on-surface-variant/40 mb-4">
              search_insights
            </span>
            <h6 className="font-bold text-on-surface">Found a subscription we missed?</h6>
            <p className="text-sm text-on-surface-variant mt-1 mb-6">
              Scan your connected bank accounts for more recurring payments.
            </p>
            <button className="bg-surface-container-high px-8 py-3 rounded-full font-bold text-sm hover:bg-surface-container-highest transition-all">
              Run Deep Scan
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
