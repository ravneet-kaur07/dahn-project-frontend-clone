"use client"
import { createContext, useContext, useEffect, useState } from "react";
import { fetchRole } from "@/api/api";

const AuthContext= createContext(null);

export const AuthProvider= ({children})=>{
    const [user, setUser]= useState(null);
    const [loading, setLoading]= useState(true);

    useEffect(()=>{
        const loadUser= async()=>{
            try{
                const data= await fetchRole();
                setUser(data);
            }catch(err){
                setUser(null);
            }finally{
                setLoading(null);
            }
        }
        loadUser();
    },[])


    return(
        <AuthContext.Provider value={{user, setUser, loading}}>
            {children}
        </AuthContext.Provider>
    )

}

export const useAuth=()=>useContext(AuthContext);


