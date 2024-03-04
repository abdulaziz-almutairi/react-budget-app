export function Target(){
    return(
        <div className="form-style">
            <div>
                <label htmlFor="target"><p>Set target : </p></label>
                <input id="target" type="text" />
            </div>
            <button className="btn" type="submit">Reset</button>

            <p>Current saving: </p>
            <p>Target: </p>
            <p>Progress: 0% </p> <progress value="0" max="100">70 %</progress>
        </div>
    )
}