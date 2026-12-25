import { useState } from 'react';
import { Plus } from 'lucide-react';
import { CATEGORIES } from '../api';
import useData from '../components/useData';
import Status from '../components/Status';
import TransactionTable from '../components/TransactionTable';

const empty = { search: '', type: '', category: '', mode: '', from: '', to: '', sort: 'newest' };

export default function Transactions({ fixedType, ...props }) {
  const [f, setF] = useState(empty);
  const set = (key) => (e) => setF({ ...f, [key]: e.target.value });
  const type = fixedType || f.type;
  const categories = type ? CATEGORIES[type] : [...new Set([...CATEGORIES.income, ...CATEGORIES.expense])];

  let { from, to } = f;
  if (!f.mode) from = to = '';
  if (f.mode === 'day') to = from;
  const query = new URLSearchParams(
    Object.entries({ search: f.search, type, category: f.category, from, to, sort: f.sort }).filter(([, v]) => v),
  );
  const { data, error, loading } = useData(`?${query}`, props.version);
  const title = fixedType ? (fixedType === 'income' ? 'Income' : 'Expenses') : 'All transactions';

  return (
    <>
      <div className="flex justify-between items-center gap-3">
        <h2 className="text-2xl font-extrabold">{title}</h2>
        {fixedType && <button className="btn" onClick={() => props.openModal({ type: fixedType })}><Plus size={18} /> Add {fixedType}</button>}
      </div>

      <div className="card grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <input className="input" placeholder="Search by title" value={f.search} onChange={set('search')} />
        {!fixedType && (
          <select className="input" aria-label="Type" value={f.type} onChange={(e) => setF({ ...f, type: e.target.value, category: '' })}>
            <option value="">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        )}
        <select className="input" aria-label="Category" value={f.category} onChange={set('category')}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select className="input" aria-label="Date filter" value={f.mode} onChange={set('mode')}>
          <option value="">All dates</option>
          <option value="day">On a date</option>
          <option value="range">Custom range</option>
        </select>
        {f.mode && <input className="input" type="date" aria-label={f.mode === 'day' ? 'Date' : 'From date'} value={f.from} onChange={set('from')} />}
        {f.mode === 'range' && <input className="input" type="date" aria-label="To date" min={f.from} value={f.to} onChange={set('to')} />}
        <select className="input" aria-label="Sort" value={f.sort} onChange={set('sort')}>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
        <button className="text-green-800 font-semibold text-left" onClick={() => setF(empty)}>Clear filters</button>
      </div>

      {error || !data ? <Status error={error} /> : (
        <div className={loading ? 'opacity-50' : ''}><TransactionTable rows={data} {...props} /></div>
      )}
    </>
  );
}
