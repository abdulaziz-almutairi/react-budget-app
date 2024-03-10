import { ChangeEvent, FormEvent, useState } from "react";
import "../App.css";
import { Form } from "./Form";
import dayjs, { Dayjs } from "dayjs";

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

export function IncomeWrapper() {
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [income, setIncome] = useState<Income>({
    id: +new Date(),
    source: "",
    amount: 0,
    date: new Date().toLocaleString(),
  });
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setIncome({
      ...income,
      [name]: value,
    });
  };
  const handleChangeDate = (value: Dayjs | null) => {
    if (value) {
      setIncome({
        ...income,
        date: value.toDate().toLocaleDateString(),
      });
    }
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
        handleChangeDate={handleChangeDate}
        inputs={iNCOME_INPUTS}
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
