import "server-only";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const expensesFile = path.join(process.cwd(), "data", "expenses.json");
// path.join(process.cwd(), "data", "expenses.json") constructs the absolute path to the expenses JSON file relative to the current working directory and sets it as the expensesFile constant.

const budgetsFile = path.join(process.cwd(), "data", "budgets.json");
// path.join(process.cwd(), "data", "budgets.json") constructs the absolute path to the budgets JSON file relative to the current working directory and sets it as the budgetsFile constant.

export async function getExpenses() {
  const text = await readFile(expensesFile, "utf8");
  const expenses = JSON.parse(text);
  return expenses.sort((a, b) => b.date.localeCompare(a.date));
  // readFile(expensesFile, "utf8") reads the contents of the expenses JSON file as a UTF-8 string. expenses = JSON.parse(text) converts the string to a JavaScript object. expenses.sort((a, b) => b.date.localeCompare(a.date)) sorts the expenses by date in descending order.
};

export async function saveExpenses(expenses) {
  await writeFile(expensesFile, JSON.stringify(expenses, null, 2));
  // writeFile(expensesFile, JSON.stringify(expenses, null, 2)) writes the expenses array as a formatted JSON string to the expenses JSON file. The null and 2 arguments ensure the JSON is pretty-printed with 2-space indentation.
};

export async function getExpense(id) {
  const expenses = await getExpenses();
  return expenses.find((expense) => expense.id === id);
  // this getExpense(id) function finds one expense by its ID from the list of expenses.
};

export async function createExpense({ title, amount, category, date }) {
  const expenses = await getExpenses();
  const expense = { id: crypto.randomUUID(), title: title.trim(), amount, category, date};
  await saveExpenses([...expenses, expense]);
  return expense;
  // by adding { title, amount, category, date } to the function parameters, we can create a new expense object with the provided details. expenses = await getExpenses() retrieves the current list of expenses from the JSON file. expense = { id: crypto.randomUUID(), title: title.trim(), amount, category, date } creates the new expense object. await saveExpenses([...expenses, expense]) saves the updated list of expenses back to the JSON file. return expense returns the newly created expense object.
};

export async function updateExpense(id, { title, amount, category, date }) {
  const expenses = await getExpenses();
  const expense = expenses.find((expense) => expense.id === id);
  if (!expense) {
    return null;
  }

  const updated = { ...expense, title: title.trim(), amount, category, date};
  await saveExpenses(expenses.map((expense) => (expense.id === id ? updated: expense)));
  return updated;
  // this updateExpense function copies the old expense with {...expense} and overwrites the 4 fields (title, amount, category, date) with the new values. It then saves the updated list of expenses back to the JSON file and returns the updated expense object. If the expense is not found, it returns null.
}

export async function deleteExpense(id) {
  const expenses = await getExpenses();
  const remaining = expenses.filter((expense) => expense.id !== id);
  if (remaining.length === expenses.length) {
    return false;
  }
  await saveExpenses(remaining);
  return true;
};

export async function getBudgets() {
  const text = await readFile(budgetsFile, "utf8");
  return JSON.parse(text);
};