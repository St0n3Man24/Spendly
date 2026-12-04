export function formatMoney(amount) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD"}).format(amount);
  // new Intl.NumberFormat creates a number formatter for the specified locale and options. Within the formatter ("en-US", { style: "currency", currency: "USD" }) defines the locale and currency format. The .format(amount) method then applies this formatting to the given amount.
};

export function sum(expenses) {
  return expenses.reduce((total, expense) => total + expense.amount, 0);
  // reduce iterates over the array of expenses, accumulating the total amount. The initial value of the accumulator is 0.
};

export function formatMonth(month) {
  const [year, monthNumber] = month.split("-");
  return new Date(year, monthNumber - 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
  // The formatMonth function takes a month string in the format "YYYY-MM" and splits it into a year and month number. It then creates a new Date object using these values (subtracting 1 from the month number since JavaScript months are zero-indexed) and formats it to a more readable string format using toLocaleDateString with options for long month and numeric year.
};

export function getMonths(expenses) {
  return [...new Set(expenses.map((expense) => expense.date.slice(0, 7)))]
  // The getMonths function extracts the unique months from the expenses array. It maps over the expenses to get the first 7 characters of the date (which represents the year and month), then uses a Set to filter out duplicates, and finally converts it back to an array using the spread operator.
};