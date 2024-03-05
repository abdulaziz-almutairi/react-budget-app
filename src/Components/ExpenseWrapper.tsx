import { useState } from "react";
import { Expense } from "./ExpenseForm";

type Expenses ={
    source: string,
    amount: number,
    date: string
  }

export function ExpenseWrapper() {
    const [expenses,setExpenses] = useState<Expenses[]>([]);
    const [source, setSource] = useState("")
    const [amount, setAmount] = useState(0)
    const [date, setDate] = useState(null)
    const handleChangeSource = (e) => {
      let value = e.target.value
      setSource(value)
    }
    const handleChangeAmount = (e) => {
      let value = e.target.value
      setAmount(value)
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        let newExpense = {
            source: source,
            amount: amount,
            date: new Date().toLocaleDateString()
        }
        setExpenses([...expenses,newExpense])
    }

    return(
        <>
        <Expense handleChangeSource={handleChangeSource} handleChangeAmount={handleChangeAmount} handleSubmit={handleSubmit}/>
        <ul>
          {expenses.map((expense) => {
              return(
                <li>
                  <p>{expense.source}</p>
                  <p>{expense.amount}</p>
                  <p>{expense.date}</p>
                </li>
              )
            })
          }
        </ul>
        </>
    )
}