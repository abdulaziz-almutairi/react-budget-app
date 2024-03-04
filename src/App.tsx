import {Income} from '../Components/Income'
import {Expense} from '../Components/Expense'
import {Target} from '../Components/Target'
import './App.css';

function App() {
  return (
    <div>
      <div className='container'>
          {Income()}
          {Expense()}
          {Target()}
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
