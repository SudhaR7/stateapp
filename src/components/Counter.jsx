import React, { use, useState } from 'react'

const Counter = () => {
       
   let [count,setCount]= useState(0)
   
    function handleIncrement(){
     setCount((prevCount)=>{
      return(prevCount+1)
     })
     setCount((prevCount)=>{
      return(prevCount+1)
     })
     setCount((prevCount)=>{
      return(prevCount+1)
     })
        
    }
    function handleDecrement(){
        setCount(count-=1)
        setCount(count-=1)
        setCount(count-=1)
        
    }
  return (
    <div>Counter
        <h2>Counter :{count}</h2>
        <button onClick={handleIncrement}>Increment</button>
         <button onClick={handleDecrement}>Decrement</button>
    </div>
  )
}

export default Counter