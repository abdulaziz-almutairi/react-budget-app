import { ChangeEvent, FormEvent, useState } from "react";
import dayjs, { Dayjs } from "dayjs";

import { Form } from "./Form";
import { ListItems } from "./ListItems";
import "../App.css";

export type Expense = {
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

type ExpenseWrapperProps = {
  expenses: Expense[];
  setExpenses: (key: Expense[]) => void;
  handleDelete: (key: number) => void;
};

export function ExpenseWrapper({
  expenses,
  setExpenses,
  handleDelete,
}: ExpenseWrapperProps) {
  const [expense, setExpense] = useState<Expense>({
    id: +new Date(),
    source: "",
    amount: 0,
    date: new Date().toLocaleDateString(),
  });
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setExpense({
      ...expense,
      [name]: value,
    });
  };
  const handleChangeDate = (value: Dayjs | null) => {
    if (value) {
      setExpense({
        ...expense,
        date: value.toDate().toLocaleDateString(),
      });
    }
  };
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newExpense: Expense = {
      id: +new Date(),
      source: expense.source,
      amount: +expense.amount,
      date: expense.date,
    };
    setExpenses([...expenses, newExpense]);
  };
  return (
    <>
      <Form
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        handleChangeDate={handleChangeDate}
        inputs={Expense_INPUTS}
      />

      <ListItems items={expenses} handleDelete={handleDelete} />
    </>
  );
}
