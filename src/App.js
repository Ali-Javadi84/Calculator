
import './App.css';
import { useState } from 'react';

function App() {

  const [display,setDisplay]=useState("0");
  const [expression,setExpression]=useState([]);
  
  const handleClick=(value)=>{
    setDisplay(value);
    setExpression([...expression,value]);
  }
  const calcResult=()=>{
    const result=expression
    .join("")
    .split(/(\D)/g)
    .map(value=>(value.match(/\d/g) ? parseInt(value,0):value))
    .reduce((output,value,index,array)=>{
      switch(value){
        case "+":
          return (output=output+array[index+1]);
        case "-":
          return (output=output-array[index+1]);
        case "×":
          return (output=output*array[index+1]);
        case "÷":
          return (output=output/array[index+1]);
        default:
          return output;
      }
    });
    setDisplay(result);
    setExpression("");
  }
  return (
    <div className='App'>
     <h3 className='display'>{display}</h3>
     <span className='expression'>{expression}</span>
      <section className='panel'>
       <section className='numbers'>
        <button onClick={()=> handleClick(7)}>7</button>
        <button onClick={()=> handleClick(8)}>8</button>
        <button onClick={()=> handleClick(9)}>9</button>

        <button onClick={()=> handleClick(4)}>4</button>
        <button onClick={()=> handleClick(5)}>5</button>
        <button onClick={()=> handleClick(6)}>6</button>

        <button onClick={()=> handleClick(1)}>1</button>
        <button onClick={()=> handleClick(2)}>2</button>
        <button onClick={()=> handleClick(3)}>3</button>

        <button onClick={()=> handleClick(0)}>0</button>
       </section>
        <section className='operators'>
        <button onClick={()=> handleClick("÷")}>÷</button>
        <button onClick={()=> handleClick("×")}>×</button>
        <button onClick={()=> handleClick("-")}>-</button>
        <button onClick={()=> handleClick('+')}>+</button>
        <button onClick={()=> calcResult()}>=</button>
        </section>
      </section>    
    </div>
  );
}

export default App;
