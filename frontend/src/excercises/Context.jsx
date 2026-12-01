import { createContext, useContext, useState } from "react";

const UserContext = createContext()

export function AppProvider({children}){
    const [user, setUser] = useState({name: 'Atul'})
    return (
        <UserContext.Provider value={{data: user}}>
            {children}
        </UserContext.Provider>
    )
}

export function useProfile(){
    const c = useContext(UserContext)
    return c
}
