import { createContext, useState } from "react";

const UserContext = createContext()

export function AppProvider({children}){
    const [user, setUser] = useState({name: 'Atul'})
    return (
        <UserContext.Provider value={{user}}>
            {children}
        </UserContext.Provider>
    )
}

function profile(){
    
}
