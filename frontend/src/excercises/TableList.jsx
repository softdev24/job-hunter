import { useEffect, useState } from 'react';

function TableList() {
    const [ list, setList ] = useState({
        users: []
    })

    useEffect(()=>{
        fetch('https://dummyjson.com/users')
        .then((res)=>res.json())
        .then((res)=>{
            // console.log(res)
            setList(res)
        })
    }, [])

    return <>
        <ul>
            {list?.users.map((e)=>{
                return (
                    <li key={e.id}>{e.firstName} {e.lastName}</li>
                )
            })}
        </ul>
    </>;
}

export default TableList;
