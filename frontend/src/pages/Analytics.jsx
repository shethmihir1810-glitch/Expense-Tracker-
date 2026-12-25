import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { money } from '../api';
import useData from '../components/useData';
import Status from '../components/Status';

const COLORS = ['#18794e', '#62c08a', '#f2a93b', '#3b82c4', '#8b6fc0', '#e2685c', '#2aa7a0', '#8a948d'];

function Chart({ title, children }) {
  return (
    <div className="card min-w-0">
      <h3 className="font-extrabold mb-3">{title}</h3>
      <ResponsiveContainer width="100%" height={280}>{children}</ResponsiveContainer>
    </div>
  );
}

export default function Analytics({ version }) {
  const { data, error } = useData('/summary', version);
  if (!data) return <Status error={error} />;
  if (!data.count) return <p className="card text-center">No data yet. Add a transaction to see your charts.</p>;
  const tip = <Tooltip formatter={(v) => money(v)} />;

  return (
    <>
      <h2 className="text-2xl font-extrabold">Analytics</h2>
      <div className="grid gap-4 xl:grid-cols-2">
        <Chart title="Income vs expense">
          <BarChart data={data.monthly}>
            <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis />{tip}<Legend />
            <Bar dataKey="income" name="Income" fill="#18794e" />
            <Bar dataKey="expense" name="Expense" fill="#e2685c" />
          </BarChart>
        </Chart>
        <Chart title="Monthly expenses">
          <LineChart data={data.monthly}>
            <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" padding={{ left: 20, right: 20 }} /><YAxis />{tip}
            <Line dataKey="expense" name="Expense" stroke="#18794e" strokeWidth={3} />
          </LineChart>
        </Chart>
        {data.categories.length > 0 && (
          <Chart title="Expenses by category">
            <PieChart>
              <Pie data={data.categories} dataKey="value" nameKey="name" outerRadius={90}>
                {data.categories.map((c, i) => <Cell key={c.name} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              {tip}<Legend />
            </PieChart>
          </Chart>
        )}
      </div>
    </>
  );
}
