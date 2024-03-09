import { Form } from "./Components/IncomeForm";
import { IncomeWrapper } from "./Components/IncomeWrapper";
import { ExpenseForm } from "./Components/ExpenseForm";
import { ExpenseWrapper } from "./Components/ExpenseWrapper";
import { Target } from "./Components/TargetForm";
import { useState } from "react";
import "./App.css";
import React from "react";
import { Button, Grid } from "@mui/material";

function App() {
  return (
    <div>
      <div className="container">
        <h1>Budget app</h1>
        <Grid container>
          <Grid item xs={6} md={3}>
            <IncomeWrapper />
          </Grid>
          <Grid item xs={6} md={3}>
            <ExpenseWrapper />
          </Grid>
        </Grid>
      </div>
      <div className="center">
        <p>Current balance : </p>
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
