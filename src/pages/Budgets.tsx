import { budgetGroups, monthlyBudgetSummary, savingsGoals } from '../data/mockData';

function fmt(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);
}

const barHeights = ['40%', '65%', '50%', '85%', '70%', '95%', '45%'];

export default function Budgets() {
  const lifeEssentials = budgetGroups[0];
  const discretionary = budgetGroups[1];

  return (
    <div className="p-12 bg-background text-on-background min-h-screen">
      {/* Header */}
      <header className="flex justify-between items-end mb-12">
        <div>
          <span className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-2 block font-label">
            Financial Overview
          </span>
          <h2 className="text-5xl font-extrabold font-headline tracking-tight text-on-background">
            Budget Planner
          </h2>
        </div>
        <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-8 py-4 rounded-full font-bold shadow-lg shadow-primary/20 flex items-center gap-3 transition-transform active:scale-95">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
            add_circle
          </span>
          New Group
        </button>
      </header>

      <div className="grid grid-cols-12 gap-8">
        {/* Monthly Summary Hero */}
        <div className="col-span-12 bg-surface-container-low rounded-xl p-10 flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-on-surface-variant font-medium font-label uppercase text-sm">
              Monthly Spending Limit
            </p>
            <h3 className="text-6xl font-black font-headline text-primary">
              {fmt(monthlyBudgetSummary.limit)}
            </h3>
          </div>
          <div className="flex gap-12 text-right">
            <div>
              <p className="text-on-surface-variant font-medium font-label uppercase text-sm">Spent</p>
              <p className="text-3xl font-bold font-headline text-on-background">
                {fmt(monthlyBudgetSummary.spent)}
              </p>
            </div>
            <div>
              <p className="text-on-surface-variant font-medium font-label uppercase text-sm">Remaining</p>
              <p className="text-3xl font-bold font-headline text-secondary">
                {fmt(monthlyBudgetSummary.remaining)}
              </p>
            </div>
          </div>
        </div>

        {/* Life Essentials */}
        <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-10">
            <div>
              <h4 className="text-2xl font-bold font-headline text-on-background">{lifeEssentials.name}</h4>
              <p className="text-on-surface-variant text-sm mt-1">{lifeEssentials.description}</p>
            </div>
            <span className="bg-secondary-fixed text-on-secondary-fixed px-4 py-1 rounded-full text-xs font-bold tracking-tight">
              ON TRACK
            </span>
          </div>
          <div className="space-y-8">
            <div>
              <div className="flex justify-between mb-3 items-baseline">
                <span className="text-sm font-semibold text-on-surface-variant">Overall Progress</span>
                <span className="text-lg font-bold font-headline">
                  {fmt(lifeEssentials.spent)} / {fmt(lifeEssentials.limit)}
                </span>
              </div>
              <div className="h-4 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <div
                  className="h-full bg-secondary rounded-full shadow-[0_0_12px_rgba(0,110,44,0.3)]"
                  style={{ width: `${(lifeEssentials.spent / lifeEssentials.limit) * 100}%` }}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {lifeEssentials.subcategories.map((sub) => (
                <div key={sub.name} className="bg-surface-container-low p-5 rounded-DEFAULT">
                  <p className="text-xs font-bold text-on-surface-variant mb-1 font-label uppercase">
                    {sub.name}
                  </p>
                  <p className="text-xl font-bold font-headline">{fmt(sub.spent)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Savings Goals */}
        <div className="col-span-12 lg:col-span-4 bg-primary text-on-primary rounded-lg p-8 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute -right-12 -top-12 opacity-10 group-hover:scale-110 transition-transform duration-700">
            <span className="material-symbols-outlined" style={{ fontSize: '12rem' }}>savings</span>
          </div>
          <div>
            <h4 className="text-2xl font-bold font-headline mb-2">Savings Goals</h4>
            <p className="text-primary-fixed/80 text-sm leading-relaxed">
              Building long-term wealth through automated contributions.
            </p>
          </div>
          <div className="mt-12">
            <div className="flex justify-between mb-2">
              <span className="text-xs font-bold font-label text-primary-fixed">QUARTERLY TARGET</span>
              <span className="text-xs font-bold font-label text-primary-fixed">{savingsGoals.quarterlyTarget}%</span>
            </div>
            <div className="h-2 w-full bg-on-primary/20 rounded-full mb-6">
              <div
                className="h-full bg-on-primary rounded-full"
                style={{ width: `${savingsGoals.quarterlyTarget}%` }}
              />
            </div>
            <p className="text-3xl font-black font-headline">{fmt(savingsGoals.balance)}</p>
            <p className="text-xs text-primary-fixed mt-1">
              Current Balance across {savingsGoals.accounts} accounts
            </p>
          </div>
        </div>

        {/* Discretionary (Over Budget) */}
        <div className="col-span-12 lg:col-span-6 bg-surface-container-lowest rounded-lg p-8 shadow-sm">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h4 className="text-2xl font-bold font-headline text-on-background">{discretionary.name}</h4>
              <p className="text-on-surface-variant text-sm mt-1">{discretionary.description}</p>
            </div>
            <span className="bg-error-container text-on-error-container px-4 py-1 rounded-full text-xs font-bold tracking-tight">
              OVER BUDGET
            </span>
          </div>
          <div className="mb-6">
            <div className="flex justify-between mb-3 items-baseline">
              <span className="text-sm font-semibold text-on-surface-variant">Spent vs Budget</span>
              <span className="text-lg font-bold font-headline text-error">
                {fmt(discretionary.spent)} / {fmt(discretionary.limit)}
              </span>
            </div>
            <div className="h-4 w-full bg-surface-container-highest rounded-full overflow-hidden">
              <div className="h-full bg-error w-full rounded-full shadow-[0_0_12px_rgba(186,26,26,0.3)]" />
            </div>
          </div>
          <div className="space-y-4">
            {discretionary.subcategories.map((sub) => (
              <div
                key={sub.name}
                className="flex items-center justify-between p-4 bg-surface-container-low rounded-DEFAULT"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary shadow-sm">
                    <span className="material-symbols-outlined text-xl">{sub.icon}</span>
                  </div>
                  <span className="font-semibold text-on-surface">{sub.name}</span>
                </div>
                <span className={`font-bold ${sub.spent > discretionary.limit / discretionary.subcategories.length ? 'text-error' : 'text-on-surface'}`}>
                  {fmt(sub.spent)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Budget Health Pulse */}
        <div className="col-span-12 lg:col-span-6 bg-surface-container-low rounded-lg p-8 flex flex-col">
          <h4 className="text-xl font-bold font-headline text-on-background mb-6">Budget Health Pulse</h4>
          <div className="flex-grow flex items-center justify-center border-2 border-dashed border-outline-variant/30 rounded-xl relative min-h-[200px]">
            <div className="absolute inset-0 p-8 flex items-end gap-2 overflow-hidden">
              {barHeights.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 bg-primary/20 rounded-t-lg transition-all hover:bg-primary/40"
                  style={{ height: h }}
                />
              ))}
            </div>
            <div className="relative z-10 text-center px-12">
              <div className="inline-flex items-center gap-2 bg-tertiary-fixed-dim text-on-tertiary-fixed px-3 py-1 rounded-full text-xs font-bold mb-4">
                <span className="w-2 h-2 rounded-full bg-on-tertiary-fixed animate-pulse" />
                REAL-TIME ANALYTICS
              </div>
              <p className="text-lg font-semibold text-on-surface mb-2">
                Spending velocity is 12% lower than last month.
              </p>
              <p className="text-sm text-on-surface-variant">
                You're on track to save an additional $450 this month.
              </p>
            </div>
          </div>
          <div className="mt-6 flex justify-between items-center">
            <button className="text-primary font-bold text-sm hover:underline">View detailed report</button>
          </div>
        </div>
      </div>
    </div>
  );
}
