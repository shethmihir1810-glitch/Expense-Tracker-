import { Pencil, Trash2 } from 'lucide-react';
import { api, money } from '../api';

export default function TransactionTable({ rows, openModal, refresh, notify }) {
  async function remove(t) {
    if (!window.confirm(`Delete "${t.title}"?`)) return;
    try {
      await api(`/${t._id}`, 'DELETE');
      notify('Transaction deleted');
      refresh();
    } catch (err) {
      notify(err.message, true);
    }
  }

  if (!rows.length) return <p className="card text-center text-gray-500">No transactions found. Add one or change the filters.</p>;

  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-left whitespace-nowrap">
        <thead className="text-sm text-green-800">
          <tr>{['Title', 'Category', 'Date', 'Amount', 'Actions'].map((h) => <th key={h} className="p-2">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((t) => (
            <tr key={t._id} className="border-t border-green-100">
              <td className="p-2 font-semibold">{t.title}</td>
              <td className="p-2">{t.category}</td>
              <td className="p-2">{new Date(t.date).toLocaleDateString('en-IN', { timeZone: 'UTC' })}</td>
              <td className={`p-2 font-semibold ${t.type === 'income' ? 'text-green-700' : 'text-red-600'}`}>
                {t.type === 'income' ? '+' : '−'}{money(t.amount)}
              </td>
              <td className="p-2 space-x-3">
                <button onClick={() => openModal(t)} aria-label={`Edit ${t.title}`}><Pencil size={17} /></button>
                <button onClick={() => remove(t)} aria-label={`Delete ${t.title}`} className="text-red-600"><Trash2 size={17} /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
