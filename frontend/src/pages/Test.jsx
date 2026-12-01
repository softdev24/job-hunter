// import { useProfile } from "../excercises/Context"
import useMyHook from "../excercises/MyHook"

function Test(){
    // const { data } = useProfile()

    const d = useMyHook()

    return (
        // <h1>My name is {data.name}</h1>

        <>
            <h1>List</h1>
            <ul>
                {d.map((e)=>{
                    return (
                        <li key={e.id}>{e.id}) {e.name})</li>
                    )
                })}
            </ul>
        </>
    )
}

export default Test