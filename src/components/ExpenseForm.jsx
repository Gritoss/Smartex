import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addExpense } from "../features/expense/expenseSlice";

export default function ExpenseForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    shouldUnregister: false, // 🔥 THIS IS THE FIX
  });

  const dispatch = useDispatch();

  const onSubmit = (data) => {
    const expense = {
      id: Date.now(),
      title: data.title,
      amount: Number(data.amount),
      date: data.date,
    };

    console.log("SUBMIT DATA:", expense);

    dispatch(addExpense(expense));
    reset(); // ✅ WILL WORK NOW
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h3>Add Expense</h3>

      <input
        placeholder="Title"
        {...register("title", { required: true })}
      />

      <input
        type="number"
        placeholder="Amount"
        {...register("amount", { required: true })}
      />

      <input
        type="date"
        {...register("date", { required: true })}
      />

      <button type="submit">Add Expense</button>
    </form>
  );
}
