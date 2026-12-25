import { useState } from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';
import { LayoutDashboard, ArrowDownCircle, ArrowUpCircle, List, PieChart, Plus, Wallet } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Analytics from './pages/Analytics';
import TransactionModal from './components/TransactionModal';

const links = [
  ['/', 'Dashboard', LayoutDashboard],
  ['/income', 'Income', ArrowDownCircle],
  ['/expenses', 'Expenses', ArrowUpCircle],
  ['/transactions', 'Transactions', List],
  ['/analytics', 'Analytics', PieChart],
];

export default function App() {
  const [modal, setModal] = useState(null); // null, or the transaction being added/edited
  const [version, setVersion] = useState(0); // bump to refetch data
  const [toast, setToast] = useState(null);

  const notify = (text, error) => {
    setToast({ text, error });
    setTimeout(() => setToast(null), 3000);
  };
  const refresh = () => setVersion((v) => v + 1);
  const shared = { version, refresh, notify, openModal: setModal };

  return (
    <div className="min-h-screen md:flex">
      <aside className="bg-white border-green-100 border-b md:border-r md:w-60 p-4 shrink-0">
        <h1 className="flex items-center gap-2 text-xl font-extrabold text-green-800 mb-4"><Wallet /> Expense Tracker</h1>
        <nav className="flex md:flex-col gap-1 overflow-x-auto">
          {links.map(([to, label, Icon]) => (
            <NavLink key={to} to={to} className={({ isActive }) =>
              `flex items-center gap-2 rounded-lg px-3 py-2 whitespace-nowrap ${isActive ? 'bg-green-100 text-green-900 font-semibold' : 'hover:bg-green-50'}`}>
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="flex-1 min-w-0 p-4 md:p-8 space-y-5">
        <div className="flex justify-end">
          <button className="btn" onClick={() => setModal({ type: 'expense' })}><Plus size={18} /> Add transaction</button>
        </div>
        <Routes>
          <Route path="/" element={<Dashboard {...shared} />} />
          <Route path="/income" element={<Transactions key="income" fixedType="income" {...shared} />} />
          <Route path="/expenses" element={<Transactions key="expense" fixedType="expense" {...shared} />} />
          <Route path="/transactions" element={<Transactions key="all" {...shared} />} />
          <Route path="/analytics" element={<Analytics {...shared} />} />
        </Routes>
      </main>

      {modal && <TransactionModal initial={modal} close={() => setModal(null)} refresh={refresh} notify={notify} />}
      {toast && (
        <div role="status" className={`fixed bottom-4 right-4 z-20 rounded-lg px-4 py-3 text-white shadow-lg ${toast.error ? 'bg-red-600' : 'bg-green-800'}`}>
          {toast.text}
        </div>
      )}
    </div>
  );
}
