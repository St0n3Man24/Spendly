import { createExpense, getExpenses } from "@/lib/expenses";
import { validateExpense } from "@/lib/validate";

export async function GET() {
  const expenses = await getExpenses();
  return Response.json(expenses);
  // export async function GET() { ... } defines an asynchronous GET handler for the /api/expenses route. It fetches the expenses data using getExpenses() and returns it as a JSON response.
};

export async function POST(request) {
  const data = await request.json();

  const error = validateExpense(data);
  if (error) {
    return Response.json({ error }, { status: 400 });
  }

  const expense = await createExpense(data);
  return Response.json(expense, { status: 201 });
};