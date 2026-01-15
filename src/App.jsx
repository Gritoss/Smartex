import Login from "./components/Login";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

function App() {
  return (
    <div>
      <h1>Smartex Dashboard</h1>

      <Login />
      <hr />

      <ExpenseForm />
      <ExpenseList />
    </div>
  );
}

export default App;
