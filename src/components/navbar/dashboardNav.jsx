"use client";
import { dashNav } from "@/config/dashNav";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { useState } from "react";

export default function DashboardNavbar(){
    const [openMenu, setOpenMenu]= useState(false);
    const {user}= useAuth();
    if(!user){
        return null;
    }
    const menu= dashNav[user.role];

    return(
        <aside className="w-64 border-r p-4 bg-indigo-950 text-white sticky top-0 h-screen overflow-y-auto">
            <h2 className="text-xl font-bold mb-6">Dashboard</h2>
            <nav className="space-y-4">
                {menu.map((item)=>{
                    if(item.parts){
                        return(
                            <div key={item.title}>
                                <p onClick={() => setOpenMenu(!openMenu)} className="block font-medium hover:text-gray-300 cursor-pointer">{item.title} </p>
                                {openMenu&&(
                                <div className="ml-4 space-y-1">
                                    {item.parts.map((part)=>(
                                        <Link key={part.title} href={part.path} className="block text-white hover:text-gray-300">{part.title}</Link>
                                    ))}
                                </div>
                                )}       
                            </div>
                        )
                    }
                    return(
                        <Link key={item.title} href={item.path} className="block font-medium hover:text-gray-300">{item.title}</Link>
                    )
                })}
            </nav>
            <button>Logout</button>
        </aside>
    )
}
