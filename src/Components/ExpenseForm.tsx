export function ExpenseForm({
  handleChangeSource,
  handleChangeAmount,
  handleSubmit,
}) {
  return (
    <div className="form-style">
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="expense">
            <p>Expense source : </p>
          </label>
          <input
            type="text"
            id="expense"
            placeholder="Electricity bill"
            onChange={handleChangeSource}
          />
        </div>
        <div>
          <label htmlFor="expense-amount">
            <p>Amount of expense : </p>
          </label>
          <input
            type="number"
            id="expense-amount"
            onChange={handleChangeAmount}
          />
        </div>
        <div>
          <label htmlFor="expense-date">
            <p>Date of expense : </p>
          </label>
          <input type="date" id="expense-date" />
        </div>
        <button className="btn" type="submit">
          Add expense
        </button>
      </form>
    </div>
  );
}
