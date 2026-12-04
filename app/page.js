import { getExpenses, getBudgets } from "@/lib/expenses";
import { CATEGORIES } from "@/lib/categories";
import { formatMoney, sum, getMonths, formatMonth } from "@/lib/helpers";
import Filters from "@/components/Filters";
import Link from "next/link";
import DeleteButton from "@/components/DeleteButton";
import BudgetBar from "@/components/BudgetBar";

export default async function HomePage({ searchParams }) {
  const filters = await searchParams;
  const expenses = await getExpenses();
  const budgets = await getBudgets();

  if (expenses.length === 0) {
    return (
      <main>
        <h1>Expenses</h1>
        <p className="muted">No expenses yet</p>
        <Link href="/expenses/new" className="button">
          + Add expenses
        </Link>
      </main>
    );
  }

  const months = getMonths(expenses);
  // The months variable is created by calling the getMonths function from the helpers.js file, passing in the expenses array. This function extracts the unique months from the expenses data, returning an array of month strings in the format "YYYY-MM". This array is then used to populate the month filter dropdown in the Filters component.
  const month = filters.month ?? months[0];
  // filters.month ?? months[0] means that if the month filter is not provided in the search parameters, it will default to the first month in the list of unique months extracted from the expenses. This ensures that there is always a valid month selected for filtering the expenses.
  const category = filters.category ?? "all";
  // filters.category ?? "all" means that if the category filter is not provided in the search parameters, it will default to "all". This ensures that all categories are shown when no specific category filter is applied.

  const monthExpenses = expenses.filter((expense) =>
    expense.date.startsWith(month),
  // The monthExpenses variable filters the expenses array to include only those expenses whose date starts with the selected month. This is done using the .filter() method, which creates a new array containing only the elements that satisfy the provided condition (in this case, that the expense's date starts with the specified month).
  );
  const shownExpenses =
    category === "all"
      ? monthExpenses
      : monthExpenses.filter((expense) => expense.category === category);
  // The shownExpenses variable further filters the monthExpenses array based on the selected category. If the category is "all", meaning no specific category filter is applied, it will show all expenses for the selected month. Otherwise, it will filter the monthExpenses array to include only those expenses that match the selected category. This is done using a ternary operator and the .filter() method.

  return (
    <main>
      <div className="page-header">
        <h1>Expenses</h1>
        <Link href="/expenses/new" className="button">
          + Add expense
        </Link>
      </div>

      <Filters months={months} month={month} category={category} />

      <section className="card">
        <h2>{formatMonth(month)} budgets</h2>
        {CATEGORIES.map((name) => (
          <BudgetBar
            key={name}
            category={name}
            spent={sum(monthExpenses.filter((expense) => expense.category === name))}
            budget={budgets[name]}
          />
        ))}
      </section>

      <section className="card">
        <div className="list-header">
          <h2>{category === "all" ? "All categories" : category}</h2>
          <p className="total">{formatMoney(sum(shownExpenses))}</p>
        </div>

        {shownExpenses.length === 0 && <p 
          className="muted">Nothing here yet.
        </p>}

        <ul className="expense-list">
          {shownExpenses.map((expense) => (
            <li key={expense.id} className="expense">
              <div>
                <p className="expense-title">{expense.title}</p>
                <p className="expense-muted">
                  {expense.category} · {expense.date}
                </p>
              </div>
              <p className="expense-amount">{formatMoney(expense.amount)}</p>
              <div className="expense-actions">
                <Link href={`/expenses/${expense.id}/edit`}>Edit</Link>
                <DeleteButton id={expense.id} />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
