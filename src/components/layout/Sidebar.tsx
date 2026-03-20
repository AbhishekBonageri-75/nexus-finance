import { NavLink } from 'react-router-dom';

const navItems = [
  { path: '/', icon: 'dashboard', label: 'Dashboard' },
  { path: '/accounts', icon: 'account_balance', label: 'Accounts' },
  { path: '/budgets', icon: 'pie_chart', label: 'Budgets' },
  { path: '/subscriptions', icon: 'calendar_today', label: 'Subscriptions' },
  { path: '/investments', icon: 'trending_up', label: 'Investments' },
  { path: '/transactions', icon: 'receipt_long', label: 'Transactions' },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-72 flex flex-col py-8 px-4 bg-[#f2f3fd] backdrop-blur-xl rounded-r-[3rem] shadow-2xl shadow-[#191b22]/5 z-50">
      <div className="px-6 mb-12">
        <h1 className="text-xl font-bold text-[#191b22] font-headline tracking-tight">
          Nexus Finance
        </h1>
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mt-1">
          Editorial Intelligence
        </p>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map(({ path, icon, label }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              isActive
                ? 'flex items-center gap-4 bg-white text-[#4285F4] rounded-full px-6 py-4 shadow-sm font-headline text-sm font-semibold transition-all duration-300'
                : 'flex items-center gap-4 text-slate-500 px-6 py-4 font-headline text-sm font-semibold hover:translate-x-1 hover:text-[#4285F4] transition-all duration-300'
            }
          >
            <span className="material-symbols-outlined">{icon}</span>
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="pt-8 border-t border-slate-200/50 space-y-2">
        <button className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-primary-container text-white text-sm font-bold shadow-lg shadow-primary/20 hover:scale-[0.98] active:opacity-80 transition-all">
          <span className="material-symbols-outlined text-sm">add</span>
          Link Institution
        </button>
        <a className="flex items-center gap-4 text-slate-500 px-6 py-3 font-headline text-sm font-semibold hover:text-[#4285F4] transition-all" href="#">
          <span className="material-symbols-outlined">settings</span>
          <span>Settings</span>
        </a>
        <a className="flex items-center gap-4 text-slate-500 px-6 py-3 font-headline text-sm font-semibold hover:text-error transition-all" href="#">
          <span className="material-symbols-outlined">logout</span>
          <span>Logout</span>
        </a>
      </div>
    </aside>
  );
}
