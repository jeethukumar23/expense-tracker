const router = require('express').Router();
const Expense = require('../models/Expense');

// GET all expenses, newest first
router.get('/', async (req, res, next) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });
    res.json(expenses);
  } catch (err) {
    next(err);
  }
});

// POST a new expense
router.post('/', async (req, res, next) => {
  try {
    const expense = await Expense.create(req.body);
    res.status(201).json(expense);
  } catch (err) {
    if (err.name === 'ValidationError') err.status = 400;
    next(err);
  }
});

// DELETE an expense by id
router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await Expense.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Expense not found' });
    res.json({ message: 'Expense deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;