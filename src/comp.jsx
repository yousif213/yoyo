import React,{useState} from "react";

function Comp(){
    const [count, setCount]=useState(0);

    const add=()=>{
        setCount(count+1);
    }
    const sub=()=>{
        setCount(count-1);
    }
    const res=()=>{
        setCount(0)
    }

    return(
        <div className="container">
            <h1 className="main">here is your counter</h1>
            <h2 className="con">{count}</h2>
            <button onClick={add} className="add">Add</button>
            <button onClick={sub} className="sub">Sub</button>
            <button onClick={res} className="res">Reset</button>
        </div>
    )
}

export default Comp;