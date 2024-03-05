import {Income} from './Components/IncomeForm'
import {IncomeWrapper} from "./Components/IncomeWrapper"
import {Expense} from './Components/ExpenseForm'
import {Target} from './Components/TargetForm'
import { useState } from 'react';
import './App.css';
import { ExpenseWrapper } from './Components/ExpenseWrapper';



function App() {

  return (
    <div>
      <div className='container'>
          <IncomeWrapper/>
          <ExpenseWrapper/>
          <Target/>
      </div>
      <div className='center'>
        <p>Current balance : </p>
        <p>Transfer to saving account</p>
        <input type="text" />
        <button className='btn'>Transfer</button>
      </div>
    </div>
  );
}

export default App;
