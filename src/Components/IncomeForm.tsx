export function Income({handleSubmit, handleChangeSource, handleChangeAmount}){

    return(
        <div className="form-style">
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="source"><p>Income source : </p></label>
                    <input type="text" id="source" placeholder="Salary"  onChange={handleChangeSource}/>
                </div>
                <div>
                    <label htmlFor="amount"><p>Amount of income : </p></label>
                    <input type="number" id="amount" onChange={handleChangeAmount}/>
                </div>
                <div>
                    <label htmlFor="date"><p>Date of income : </p></label>
                    <input type="date" id="date" />
                </div>
                <div>
                    <button className="btn" type="submit">Add Income</button>
                </div>
            </form>
            
        </div>
    )
}