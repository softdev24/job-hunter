import { useState, useCallback } from 'react'
import Navbar from './Navbar'

const useCallback1 = () => {
    const [count, setCount] = useState(0)
    const [count2, setCount2] = useState(0)

    const getRef = useCallback(()=>{
        console.log('getRef called', count)
        // return "some" + count
    }, [count])

    return (
        <>
            <Navbar count={0} getRef={getRef} />
            <h1>Count: {count}</h1>
            <button onClick={()=>setCount(count-1)}>-</button> | &nbsp;
            <button onClick={()=>setCount(count+1)}>+</button>
        </>
    )
}

export default useCallback1