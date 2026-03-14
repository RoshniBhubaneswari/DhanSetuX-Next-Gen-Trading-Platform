import { createContext,useState } from "react";
export const AppContext=createContext();

export const AppContextProvider=(props)=>{
    const backendUrl='http://localhost:3002';
    const [isLoggedin,setIsLoggedin]=useState(false)
    const [userData,setUserData]=useState(false)

    const value={
        backendUrl,
        isLoggedin, setIsLoggedin,
        userData,setUserData
    }
    return(
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}
