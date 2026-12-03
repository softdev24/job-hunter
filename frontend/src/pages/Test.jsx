import { useEffect, useLayoutEffect } from "react"
import { useSelector, useDispatch } from 'react-redux'
// import { useProfile } from "../excercises/Context"
// import useMyHook from "../excercises/MyHook"
import { increment, decrement, addBy } from "../excercises/MyReduxToolkit"


function Test(){
    // const { data } = useProfile()

    // const d = useMyHook()

    // useLayoutEffect(()=>{
    //     console.log('useLayoutEffect called')
    // }, [])

    // useEffect(()=>{
    //     console.log('useEffect called')
    // }, [])

    // const count = useSelector(state=>state.count)
    // const dispatch = useDispatch()


    const count = useSelector(state=>state.counter.count)
    const dispatch = useDispatch()


    return (
        // <h1>My name is {data.name}</h1>

        // <>
        //     <h1>List</h1>
        //     <ul>
        //         {d.map((e)=>{
        //             return (
        //                 <li key={e.id}>{e.id}) {e.name})</li>
        //             )
        //         })}
        //     </ul>
        // </>

        <>
            <h1>Hello from Test Component</h1>
            <span>Count: {count}</span>
            <button onClick={()=>dispatch(decrement())}>-</button> | &nbsp;
            <button onClick={()=>dispatch(increment())}>+</button> | &nbsp;
            <button onClick={()=>dispatch(addBy(5))}>+5</button>
        </>
    )
}

export default Test