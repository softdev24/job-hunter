function Child({getStateUp}){
    return (
        <>
            <h1>Welcome to child</h1><br />
            <button onClick={()=>getStateUp(9)}>9+</button>
        </>
    )
}

export default Child