import { TrendingUp, TrendingDown, Wallet, Receipt } from 'lucide-react';
import { money } from '../api';
import useData from '../components/useData';
import Status from '../components/Status';
import TransactionTable from '../components/TransactionTable';

export default function Dashboard(props) {
  const summary = useData('/summary', props.version);
  const list = useData('', props.version);
  if (!summary.data || !list.data) return <Status error={summary.error || list.error} />;
  const s = summary.data;
  const cards = [
    ['Remaining balance', money(s.balance), Wallet],
    ['Total income', money(s.income), TrendingUp],
    ['Total expenses', money(s.expense), TrendingDown],
    ['Total transactions', s.count, Receipt],
  ];

  return (
    <>
      <h2 className="text-2xl font-extrabold">Dashboard</h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(([label, value, Icon], i) => (
          <div key={label} className="card" style={i === 0 ? { background: '#d9f3e2' } : undefined}>
            <p className="flex justify-between text-sm">{label} <Icon size={20} className="text-green-700" /></p>
            <p className="text-2xl font-extrabold mt-2 break-words">{value}</p>
          </div>
        ))}
      </div>
      <h3 className="font-extrabold">Recent transactions</h3>
      <TransactionTable rows={list.data.slice(0, 5)} {...props} />
    </>
  );
}
