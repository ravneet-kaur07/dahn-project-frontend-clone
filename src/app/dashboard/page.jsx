"use client"
import { useAuth } from "@/context/AuthContext";

export default function Dashboard(){
    const {user}= useAuth();
    console.log("User:",user);
    return(
        <h1>Welcome to the Dashboard......</h1>
    )
}