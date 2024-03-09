import { ChangeEvent, FormEvent, useState } from "react";
import "../App.css";
import { Form } from "./IncomeForm";
import { Target } from "./TargetForm";

type Expense = {
  id: number;
  source: string;
  amount: number;
  date: string;
};

const Expense_INPUTS = [
  {
    name: "source",
    id: "source",
    label: "Expense Source",
  },
  {
    name: "amount",
    id: "amount",
    label: "Expense Amount",
  },
];

const EXPENSE_INPUT = [
  {
    name: "expense",
    id: "expense",
    label: "Expense Source",
  },
  {
    name: "amount",
    id: "amount",
    label: "Expense Amount",
  },
];

export function ExpenseWrapper() {
  const [Expenses, setExpenses] = useState<Expense[]>([]);
  const [Expense, setExpense] = useState<Expense>({
    id: +new Date(),
    source: "",
    amount: 0,
    date: new Date().toLocaleDateString(),
  });
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setExpense({
      ...Expense,
      [name]: value,
    });
  };
  const handleChangeDate = (value: { $d: Date }) => {
    setExpense({
      ...Expense,
      date: new Date(value.$d).toLocaleDateString(),
    });
  };
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newExpense: Expense = {
      id: +new Date(),
      source: Expense.source,
      amount: +Expense.amount,
      date: Expense.date,
    };
    setExpenses([...Expenses, newExpense]);
  };
  return (
    <>
      <Form
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        // Try to fix it (the type)
        handleChangeDate={handleChangeDate}
        inputs={Expense_INPUTS}
      />
      <ul>
        {Expenses.map((Expense) => {
          return (
            <li key={Expense.id}>
              <p>{Expense.source}</p>
              <p>{Expense.amount}</p>
              <p>{Expense.date}</p>
            </li>
          );
        })}
      </ul>
    </>
  );
}
