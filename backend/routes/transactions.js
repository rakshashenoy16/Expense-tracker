const express = require('express');
const router = express.Router();
const { addIncome, getIncomes, deleteIncome } = require('../controllers/income'); // Ensure correct import
const { addExpense, getExpense, deleteExpense } = require('../controllers/expense');

// Define the POST route for adding income
router.post('/add-income', addIncome);

// Define the GET route for getting all incomes
router.get('/get-incomes', getIncomes);

// Define the DELETE route for deleting income by ID
router.delete('/delete-income/:id', deleteIncome);

// Define the POST route for adding expense
router.post('/add-expense', addExpense);

// Define the GET route for getting all expenses
router.get('/get-expenses', getExpense);

// Define the DELETE route for deleting expense by ID
router.delete('/delete-expense/:id', deleteExpense);

module.exports = router;
