import { useSelector, useDispatch } from "react-redux";
import { deleteExpense } from "../features/expense/expenseSlice";

export default function ExpenseList() {
  const expenses = useSelector((state) => state.expenses);
  const dispatch = useDispatch();

  return (
    <div>
      <h3>Expense List</h3>

      {expenses.length === 0 && <p>No expenses added yet</p>}

      <ul>
        {expenses
          .filter(
            (exp) =>
              exp.title &&
              typeof exp.amount === "number" &&
              !Number.isNaN(exp.amount)
          )
          .map((exp) => (
            <li key={exp.id}>
              {exp.title} - ₹{exp.amount} - {exp.date}
              <button
                type="button" // ✅ VERY IMPORTANT
                onClick={() => dispatch(deleteExpense(exp.id))}
              >
                Delete
              </button>
            </li>
          ))}
      </ul>
    </div>
  );
}
