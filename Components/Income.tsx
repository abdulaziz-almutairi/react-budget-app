export function Income(){

    return(
        <div className="form-style">
            <div>
                <label htmlFor="source" ><p>Income source : </p></label>
                <input type="text" id="source" placeholder="Salary"/>
            </div>
            <div>
                <label htmlFor="amount"><p>Amount of income : </p></label>
                <input type="text" id="amount" />
            </div>
            <div>
                <label htmlFor="date"><p>Date of income : </p></label>
                <input type="date" id="date" />
            </div>
            <div>
                <button className="btn" type="submit">Add Income</button>
            </div>
            
        </div>
    )
}