import { Form } from "./Components/Form";
import { IncomeWrapper, Income } from "./Components/IncomeWrapper";
import { ExpenseWrapper, Expense } from "./Components/ExpenseWrapper";
import { FormEvent, useState } from "react";
import "./App.css";
import React from "react";
import { Button, Grid, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { SavingWrapper } from "./Components/SavingWrapper";
import { TransferWrapper } from "./Components/TransferWrapper";

function App() {
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [savingTarget, setSavingTarget] = useState(0);
  const [currentSaving, setCurrentSaving] = useState(0);
  const [transferAmount, setTransferAmount] = useState(0);
  const [transferError, setTransferError] = useState("");

  const progress = (savingTarget / currentSaving) * 100 || 0;
  let totalIncome = 0;
  incomes.forEach((income) => {
    totalIncome += income.amount;
  });
  let totalExpense = 0;
  expenses.forEach((expense) => {
    totalExpense += expense.amount;
  });
  const balance = totalIncome - totalExpense - currentSaving;

  const handleDeleteIncome = (id: number) => {
    const updateIncomes = incomes.filter((income) => income.id !== Number(id));
    setIncomes(updateIncomes);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (transferAmount <= balance) {
      setCurrentSaving((prevState) => {
        return prevState + transferAmount;
      });
      setTransferError("");
    } else {
      setTransferError("Not enough money in your balance");
    }
    setTransferAmount(0);
  };
  const handleDeleteExpense = (id: number) => {
    const updateExpense = expenses.filter(
      (expense) => expense.id !== Number(id)
    );
    setExpenses(updateExpense);
  };

  return (
    <div>
      <div className="center">
        <h1>Budget app</h1>
      </div>
      <div className="container">
        <Grid container>
          <Grid item xs={12} md={4}>
            <IncomeWrapper
              incomes={incomes}
              setIncomes={setIncomes}
              handleDelete={handleDeleteIncome}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <ExpenseWrapper
              expenses={expenses}
              setExpenses={setExpenses}
              handleDelete={handleDeleteExpense}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <SavingWrapper
              setSavingTarget={setSavingTarget}
              currentSaving={currentSaving}
              savingTarget={savingTarget}
              progress={progress}
            />
          </Grid>
        </Grid>
      </div>
      <div className="center">
        <p>Current balance : {balance}</p>
        <Grid item xs={12} md={4}>
          <TransferWrapper
            setTransferAmount={setTransferAmount}
            handleSubmit={handleSubmit}
            transferAmount={transferAmount}
          />
          {transferError && (
            <Typography color="error" textAlign="center">
              {transferError}
            </Typography>
          )}
        </Grid>
      </div>
    </div>
  );
}

export default App;
