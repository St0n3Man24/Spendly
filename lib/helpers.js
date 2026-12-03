export function formatMoney(amount) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD"}).format(amount);
  // new Intl.NumberFormat creates a number formatter for the specified locale and options. Within the formatter ("en-US", { style: "currency", currency: "USD" }) defines the locale and currency format. The .format(amount) method then applies this formatting to the given amount.
};

export function sum(expenses) {
  return expenses.reduce((total, expense) => total + expense.amount, 0);
  // reduce iterates over the array of expenses, accumulating the total amount. The initial value of the accumulator is 0.
};