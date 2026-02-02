"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedRoute({children}){
    const {user, loading}= useAuth();
    const router= useRouter();

    useEffect(()=>{
        if(!loading&&!user){
            router.push('/login');
        }
    },[loading, user]);

    if(loading){
        return <p>Loading........</p>
    }
    if(!user){
        return null;
    }
    return children;
}