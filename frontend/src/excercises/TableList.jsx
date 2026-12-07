import { useEffect, useState } from 'react';
import api from './api';

function TableList() {
    // throw new Error('Checking...')

    const [ list, setList ] = useState({
        users: []
    })

    useEffect(()=>{
        // fetch('https://dummyjson.com/users')
        // .then((res)=>res.json())
        // .then((res)=>{
        //     // console.log(res)
        //     setList(res)
        // })
        
        api.get('/user')
        .then((res)=>{
            // console.log('res', res)
            setList(res.data)
           
        })
        .catch(e=>{
            console.log(e)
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
