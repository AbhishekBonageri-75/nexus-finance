import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import FAB from '../ui/FAB';

export default function Layout() {
  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Sidebar />
      <main className="ml-72 min-h-screen">
        <Outlet />
      </main>
      <FAB />
    </div>
  );
}
