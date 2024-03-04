export function Expense() {
    return(
        <div className="form-style">
            <div>
                <label htmlFor="expense"><p>Expense source : </p></label>
                <input type="text" id="expense" placeholder="Electricity bill"/>
            </div>
            <div>
                <label htmlFor="expense-amount"><p>Amount of expense : </p></label>
                <input type="text" id="expense-amount" />
            </div>
            <div>
                <label htmlFor="expense-date"><p>Date of expense : </p></label>
                <input type="date" id="expense-date" />
            </div>
            <button className="btn" type="submit">Add expense</button>
        </div>
    )

}