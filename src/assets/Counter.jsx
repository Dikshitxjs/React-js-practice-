import React,{useState} from "react";
function Counter(){
    const[count,setCount]= useState(0);
    const increament=()=>{

        setCount(count+1);
    }

       const decrement=()=>{

        setCount(count-1);
    }
return(

    <div className="counter-container">
        <p className="count-display"> {count} </p>
        
    </div>
);
}
export default Counter;