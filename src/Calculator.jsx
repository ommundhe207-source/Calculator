import React, { useState } from 'react'
import './App.css'

 function Calculator() {
const[Display,setDisplay]=useState(" ")



const add = (val) => {
setDisplay(Display + val);
}

const clearDisplay=()=>{
    setDisplay("")
}

const backspace=()=>{
    setDisplay(Display.slice(0,-1))
}

const calculate=()=>{

const result=eval(Display);
setDisplay(result.toString())

    // try{
    //     const result=eval(Display)
    //     setDisplay(result.toString())
    // }catch{
    //     setDisplay("Error")
    // }
};
  return (
    <div>
        <h2>Calculator</h2>
        <div>{Display||'0'}</div>

        <div>
            <button onClick={clearDisplay}>C</button>
            <button onClick={backspace}>Del</button>
            <button onClick={()=>add('/')}>/</button> 
            <br></br>   

            <button onClick={()=>add('9')}>9</button> 
            <button onClick={()=>add('8')}>8</button> 
            <button onClick={()=>add('7')}>7</button> 
            <button onClick={()=>add('-')}>-</button> 
            <br></br>

            <button onClick={()=>add('6')}>6</button> 
            <button onClick={()=>add('5')}>5</button> 
            <button onClick={()=>add('4')}>4</button> 
            <button onClick={()=>add('+')}>+</button> 
            <br />

            <button onClick={()=>add('3')}>3</button> 
            <button onClick={()=>add('2')}>2</button> 
            <button onClick={()=>add('1')}>1</button> 
            <button onClick={()=>add('*')}>*</button> 
            <br></br>

            <button onClick={()=>add('00')}>00</button>
            <button onClick={()=>add('0')}>0</button>
            <button onClick={()=>add('.')}>.</button>  
            <button onClick={calculate}>=</button>    
             </div>
      
    </div>
  )
}
export default Calculator
