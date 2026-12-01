import { useEffect, useState } from "react"

function useMyHook(){
    const [data, setData] = useState([])

    useEffect(()=>{
        fetch('https://api.restful-api.dev/objects')
        .then((res)=>res.json())
        .then((res)=>{
            // console.log('res', res)
            setData(res)
        })
    }, [])

    return data
}

export default useMyHook