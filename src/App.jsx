import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  const increment=()=>{
     setCount(pre=>pre+1)
  };
   const Decrement=()=>{
       setCount(pre=>pre-1);
   }

   const reset=()=>{
    setCount(0);
   }

  return (
    <>
      <h1 className="main-title">Count App</h1> {/* Top App Title */}
      
      {/* <h2 className="sub-title">Counter App</h2> Subheading */}

      <div className="card">
        <p>Count: {count}</p>
        
        <button onClick={increment}>Add</button>
        <button onClick={Decrement}>Reduce</button>
        <button onClick={reset}>Reset</button>

        <p>
          Thank You!!!
        </p>
      </div>

      
    </>
  );
}

export default App;
