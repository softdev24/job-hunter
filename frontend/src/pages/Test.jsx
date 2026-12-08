import { useEffect, useLayoutEffect } from "react"
// import { useSelector, useDispatch } from 'react-redux'
// import { useProfile } from "../excercises/Context"
// import useMyHook from "../excercises/MyHook"
// import { increment, decrement, addBy } from "../excercises/MyReduxToolkit"
// import Parent from "../excercises/Parent"
import { useMemo, useState } from "react"
import { ErrorBoundary } from "react-error-boundary"
import TableList from "../excercises/TableList"
import TaxCalculator from "../excercises/TaxCalculator"
import { ToastContainer } from "react-toastify";
import HandleFallback from "../excercises/HandleFallback"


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


    // const count = useSelector(state=>state.counter.count)
    // const dispatch = useDispatch()


    // console.log("A")

    // setTimeout(() => {
    //     console.log('B')
    // }, 0);

    // Promise.resolve().then(()=>console.log("C"))

    // queueMicrotask(()=>console.log("D"))

    // async function test() {
    //     console.log("E")
    //     await Promise.resolve()
    //     console.log("F")
    // }

    // test()

    // console.log("G")



    // [1, [2, 3], [4, [5, 6]]]

    // const arr = [1, [2, 3], [4, [5, 6]]]
    // const stack = [...arr]
    // const result = []

    // while (stack.length) {
    //     const item = stack.shift()

    //     if(Array.isArray(item)){
    //         stack.unshift(...item)
    //     } else {
    //         result.push(item)
    //     }
    // }
    // console.log(result)

    // const [user, setUser] = useState({ name: "Abhishek" });
    // const updateName = () => {
    // //   user.name = "John";
    //   setUser((prev)=>{
    //     // prev.name = "John"
    //     // return prev

    //     return {
    //         ...prev,
    //         name: 'john'
    //     }
    //   });
    // };

    // const [count, setCount] = useState(0);
    // useEffect(() => {
    //   setCount(count + 1);
    // }, [count]);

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

        // <>
        //     <h1>Hello from Test Component</h1>
        //     <span>Count: {count}</span>
        //     <button onClick={()=>dispatch(decrement())}>-</button> | &nbsp;
        //     <button onClick={()=>dispatch(increment())}>+</button> | &nbsp;
        //     <button onClick={()=>dispatch(addBy(5))}>+5</button>
        // </>

        // <>
        //     <Parent />
        // </>

        // <>
        //     <ToastContainer position="top-right" autoClose={3000} />
        //     <ErrorBoundary fallback={<HandleFallback />}>
        //         <TableList />
        //     </ErrorBoundary>
        // </>

        // <TaxCalculator />

        <>
            {/* <button onClick={()=>updateName()}>Click!</button><br />
            <h1>user: {user.name}</h1> */}
            <h1>Hello</h1>
        </>
    )
}

export default Test