import { useState } from 'react';
import { X } from 'lucide-react';
import { api, CATEGORIES } from '../api';

export default function TransactionModal({ initial, close, refresh, notify }) {
  const [form, setForm] = useState({
    title: initial.title || '',
    amount: initial.amount || '',
    type: initial.type,
    category: initial.category || CATEGORIES[initial.type][0],
    date: initial.date?.slice(0, 10) || new Date().toLocaleDateString('en-CA'),
  });
  const [saving, setSaving] = useState(false);
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await api(initial._id ? `/${initial._id}` : '', initial._id ? 'PUT' : 'POST', { ...form, amount: Number(form.amount) });
      notify(initial._id ? 'Transaction updated' : 'Transaction added');
      refresh();
      close();
    } catch (err) {
      notify(err.message, true);
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-10 bg-black/40 grid place-items-center p-4">
      <form onSubmit={save} className="card w-full max-w-md space-y-3 max-h-full overflow-y-auto">
        <div className="flex justify-between">
          <h2 className="text-lg font-extrabold">{initial._id ? 'Edit' : 'Add'} transaction</h2>
          <button type="button" onClick={close} aria-label="Close"><X /></button>
        </div>
        <label className="block">Type
          <select className="input" value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value, category: CATEGORIES[e.target.value][0] })}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>
        <label className="block">Title
          <input className="input" required maxLength={80} pattern=".*\S.*" value={form.title} onChange={set('title')} />
        </label>
        <label className="block">Amount (₹)
          <input className="input" type="number" required min="0.01" step="0.01" value={form.amount} onChange={set('amount')} />
        </label>
        <label className="block">Category
          <select className="input" value={form.category} onChange={set('category')}>
            {CATEGORIES[form.type].map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label className="block">Date
          <input className="input" type="date" required value={form.date} onChange={set('date')} />
        </label>
        <button className="btn w-full" disabled={saving}>{saving ? 'Saving…' : 'Save transaction'}</button>
      </form>
    </div>
  );
}
