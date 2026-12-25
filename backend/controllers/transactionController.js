import Transaction from '../models/Transaction.js';

const pick = ({ title, amount, type, category, date }) => ({ title, amount, type, category, date });

export async function list(req, res) {
  const { search, type, category, from, to, sort } = req.query;
  const filter = {};
  if (search) filter.title = { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  if (type) filter.type = type;
  if (category) filter.category = category;
  if (from || to) {
    filter.date = {};
    if (from) filter.date.$gte = new Date(from);
    if (to) filter.date.$lte = new Date(`${to}T23:59:59.999Z`);
  }
  const order = sort === 'oldest' ? 1 : -1;
  res.json(await Transaction.find(filter).sort({ date: order, createdAt: order }));
}

export async function summary(req, res) {
  const rows = await Transaction.aggregate([{
    $group: {
      _id: { month: { $dateToString: { format: '%Y-%m', date: '$date' } }, type: '$type', category: '$category' },
      total: { $sum: '$amount' },
      count: { $sum: 1 },
    },
  }]);

  const totals = { income: 0, expense: 0, count: 0 };
  const months = {};
  const categories = {};
  for (const { _id: { month, type, category }, total, count } of rows) {
    totals[type] += total;
    totals.count += count;
    months[month] ??= { month, income: 0, expense: 0 };
    months[month][type] += total;
    if (type === 'expense') categories[category] = (categories[category] || 0) + total;
  }

  res.json({
    ...totals,
    balance: totals.income - totals.expense,
    monthly: Object.values(months).sort((a, b) => a.month.localeCompare(b.month)),
    categories: Object.entries(categories).map(([name, value]) => ({ name, value })),
  });
}

export async function create(req, res) {
  res.status(201).json(await Transaction.create(pick(req.body)));
}

export async function update(req, res) {
  const item = await Transaction.findById(req.params.id);
  if (!item) return res.status(404).json({ message: 'Transaction not found' });
  item.set(pick(req.body));
  res.json(await item.save());
}

export async function remove(req, res) {
  const item = await Transaction.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: 'Transaction not found' });
  res.json({ message: 'Deleted' });
}
