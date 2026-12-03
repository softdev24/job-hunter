// import { useEffect, useLayoutEffect } from "react"
// import { useSelector, useDispatch } from 'react-redux'
// import { useProfile } from "../excercises/Context"
// import useMyHook from "../excercises/MyHook"
// import { increment, decrement, addBy } from "../excercises/MyReduxToolkit"
// import Parent from "../excercises/Parent"
import TableList from "../excercises/TableList"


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


    console.log("A")

    setTimeout(() => {
        console.log('B')
    }, 0);

    Promise.resolve().then(()=>console.log("C"))

    queueMicrotask(()=>console.log("D"))

    async function test() {
        console.log("E")
        await Promise.resolve()
        console.log("F")
    }

    test()

    console.log("G")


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

        <>
            <TableList />
        </>
    )
}

export default Test