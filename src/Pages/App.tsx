import { BsCashCoin } from "react-icons/bs";
import { Link } from "react-router-dom";

import { BudgetApp } from "./BudgetApp";
import "../App.css";
import { Typography } from "@mui/material";

function App() {
  return (
    <>
      <div>
        <div className="center">
          <h1>Budget app</h1>
          <br />
          <Typography variant="h5">
            FAST BUDGET Expense Manager Manage your personal finances and easily
            track your money, expenses and budget
          </Typography>
          <br />
          <Link to="/BudgetApp" className="">
            Start '
            <BsCashCoin className="cash" />
          </Link>
        </div>
      </div>
    </>
  );
}

export default App;
