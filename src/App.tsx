import { Form } from "./Components/Form";
import { IncomeWrapper, Income } from "./Components/IncomeWrapper";
import { ExpenseWrapper, Expense } from "./Components/ExpenseWrapper";
import { useState } from "react";
import "./App.css";
import React from "react";
import { Button, Grid } from "@mui/material";
import { Link } from "react-router-dom";

function App() {
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const handleDeleteIncome = (id: number) => {
    const updateIncomes = incomes.filter((income) => income.id !== Number(id));
    setIncomes(updateIncomes);
  };

  const handleDeleteExpense = (id: number) => {
    const updateExpense = expenses.filter(
      (expense) => expense.id !== Number(id)
    );
    setExpenses(updateExpense);
  };

  let totalIncome = 0;
  incomes.forEach((income) => {
    totalIncome += income.amount;
  });
  let totalExpense = 0;
  expenses.forEach((expense) => {
    totalExpense += expense.amount;
  });
  const balance = totalIncome - totalExpense;

  return (
    <div>
      <div className="container">
        <h1>Budget app</h1>
        <Grid container>
          <Grid item xs={6} md={3}>
            <IncomeWrapper
              incomes={incomes}
              setIncomes={setIncomes}
              handleDelete={handleDeleteIncome}
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <ExpenseWrapper
              expenses={expenses}
              setExpenses={setExpenses}
              handleDelete={handleDeleteExpense}
            />
          </Grid>
        </Grid>
      </div>
      <div className="center">
        <p>Current balance : {balance}</p>
        <p>Transfer to saving account</p>
        <input type="text" />
        <Button variant="contained" type="submit">
          Transfer
        </Button>
      </div>
    </div>
  );
}

export default App;
