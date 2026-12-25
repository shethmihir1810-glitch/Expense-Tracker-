import 'dotenv/config';
import express from 'express';
import connectDB from './config/db.js';
import routes from './routes/transactionRoutes.js';

const app = express();
app.use(express.json());
app.use('/api/transactions', routes);
app.use((err, req, res, next) => {
  const bad = ['ValidationError', 'CastError'].includes(err.name);
  res.status(bad ? 400 : err.status || 500).json({ message: err.message });
});

const port = process.env.PORT || 5000;
connectDB()
  .then(() => app.listen(port, () => console.log(`API on http://localhost:${port}`)))
  .catch((err) => { console.error(err.message); process.exit(1); });
