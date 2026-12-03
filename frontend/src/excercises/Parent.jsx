import { useState } from "react"
import Child from "./Child"

function Parent(){
    const [count, setCount] = useState(0)

    function stateUp(c){
        console.log(c)
        setCount((s)=>{
            return s+c
        })
    }

    return (
        <>
            <h1>Count: {count}</h1>
            <Child getStateUp={stateUp} />
        </>
    )
}

export default Parent