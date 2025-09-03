"use client"
import React, { createContext,useContext,useState } from "react";



const ApiCartItemsContext  = createContext()

export function ApiCartItemsProvider({ children }){
    const [apiCartItems,setapiCartItems]= useState([])

    return(
        <ApiCartItemsContext.Provider value={{apiCartItems,setapiCartItems}}>
            {children}
        </ApiCartItemsContext.Provider>
    )
}

export const useApiCartItemsContext = () => useContext(ApiCartItemsContext);


    