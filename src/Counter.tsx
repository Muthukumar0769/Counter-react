import { useState } from 'react'
import './App.css'

export const Counter = () => {
      const[count,setCount]=useState(0);

const increment=()=>{
    setCount(count+1);
    if(count>=10){
        setCount(count+2);
    }
}
const decrement=()=>{
    setCount(count-1);
    if(count<=0){
        setCount(0);
    }
}
const reset=()=>{
    setCount(0);
}
  return (
    <div className="container">
        <h1 className='counter-heading'>Counter App</h1>
        <h1 className='count'>{count}</h1>
        <div className='btn'>
            <button onClick={increment}>Increase</button>
            <button onClick={decrement}>Decrease</button>
            <button onClick={reset}>Reset</button>
        </div>
    </div>
  )
}
