import { ChangeEvent, FormEvent, useState } from "react";
import "../App.css";
import { Form } from "./IncomeForm";
import { Target } from "./TargetForm";

type Income = {
  id: number;
  source: string;
  amount: number;
  date: string;
};

const iNCOME_INPUTS = [
  {
    name: "source",
    id: "source",
    label: "Income Source",
  },
  {
    name: "amount",
    id: "amount",
    label: "Income Amount",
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

export function IncomeWrapper() {
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [income, setIncome] = useState<Income>({
    id: +new Date(),
    source: "",
    amount: 0,
    date: new Date().toLocaleDateString(),
  });
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setIncome({
      ...income,
      [name]: value,
    });
  };
  const handleChangeDate = (value: { $d: Date }) => {
    setIncome({
      ...income,
      date: new Date(value.$d).toLocaleDateString(),
    });
  };
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newIncome: Income = {
      id: +new Date(),
      source: income.source,
      amount: +income.amount,
      date: income.date,
    };
    setIncomes([...incomes, newIncome]);
  };
  console.log(income);
  return (
    <>
      <Form
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        // Try to fix it (the type)
        handleChangeDate={handleChangeDate}
        inputs={iNCOME_INPUTS}
      />
      <Form
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        // Try to fix it (the type)
        handleChangeDate={handleChangeDate}
        inputs={EXPENSE_INPUT}
      />
      <ul>
        {incomes.map((income) => {
          return (
            <li key={income.id}>
              <p>{income.source}</p>
              <p>{income.amount}</p>
              <p>{income.date}</p>
            </li>
          );
        })}
      </ul>
    </>
  );
}
