import { useState } from "react"
import { Income } from "./IncomeForm"
import "../App.css"

type Income = {
    source: string,
    amount: number,
    date: string,
  }
export function IncomeWrapper(){
    const [incomes, setIncomes] = useState<Income[]>([])
    const [source, setSource] = useState("")
    const [amount, setAmount] = useState(0)
    const [date, setDate] = useState(null)
  
    const handleChangeSource = (e: React.ChangeEvent<any>) => {
      let value = e.target.value
      setSource(value)
    }
    const handleChangeAmount = (e: React.ChangeEvent<any>) => {
      let value = e.target.value
      setAmount(value)
    }
    const handleSubmit = (e: React.ChangeEvent<any>) => {
      e.preventDefault()
      const newIncome = {
        source: source,
        amount: amount,
        date: new Date().toLocaleDateString(),
      }
      setIncomes([...incomes,newIncome])
      
    }
    return(
        <>
        <Income handleChangeSource={handleChangeSource} handleChangeAmount={handleChangeAmount} handleSubmit={handleSubmit}/>
        <ul>
          {incomes.map((income) => {
              return(
                <li>
                  <p>{income.source}</p>
                  <p>{income.amount}</p>
                  <p>{income.date}</p>
                </li>
              )
            })
          }
        </ul>
        </>
    )

}