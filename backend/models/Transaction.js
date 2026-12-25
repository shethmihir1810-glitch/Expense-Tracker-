import mongoose from 'mongoose';

export const CATEGORIES = {
  income: ['Salary', 'Freelancing', 'Business', 'Other'],
  expense: ['Food', 'Shopping', 'Travel', 'Bills', 'Education', 'Entertainment', 'Healthcare', 'Other'],
};

const schema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 80 },
  amount: { type: Number, required: true, min: [0.01, 'Amount must be above 0'] },
  type: { type: String, required: true, enum: ['income', 'expense'] },
  category: {
    type: String,
    required: true,
    validate: {
      validator(value) { return CATEGORIES[this.type]?.includes(value); },
      message: 'Category does not match the type',
    },
  },
  date: { type: Date, required: true },
}, { timestamps: true });

export default mongoose.model('Transaction', schema);
