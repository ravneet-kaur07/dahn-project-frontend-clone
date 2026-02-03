"use client"
import { getProfile } from "@/api/api";
import { useEffect, useState } from "react";

export default function Profile() {
    const [profile, setProfile]= useState(null);
    const [loading, setLoading]= useState(true);

    useEffect(()=>{
        const loadProfile= async()=>{
            try{
                setLoading(true);
                const data= await getProfile();  
                setProfile(data.user); 
            }catch(err){
                console.log("Error while fetching the user profile");
            }finally{
                setLoading(false);
            }
        }
        loadProfile();
    },[])
    if(loading){
        return <h1 className="text-xl">Loading.........</h1>
    }
  return (
    <>
      <h1 className="text-3xl font-bold mb-6 text-black text-center">Account Settings</h1>
      <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-md">
        <h1 className="text-3xl font-medium text-black">Account Details</h1>
        <p className="mb-8 text-gray-500">Update your personal information</p>
        <p className="text-center text-gray-500 font-medium mb-4">PERSONAL INFORMATION</p>

      <form className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block font-medium mb-1">
            Name
          </label>
          <input type="text" name="name" id="name" value={profile.name} onChange={(e)=>e.target.value} className="w-full border border-gray-300 rounded-md h-10 px-3 focus:outline-none focus:ring-2 focus:ring-gray-500"/>
        </div>
        <div>
          <label htmlFor="role" className="block font-medium mb-1">
            Role
          </label>
          <input type="text" name="role" id="role" value={profile.role} readOnly className="w-full border border-gray-300 rounded-md h-10 px-3 focus:outline-none focus:ring-2 focus:ring-gray-500"/>
        </div>
        </div>

        <div>
        <p className="text-center text-gray-500 font-medium mb-4 mt-10">PERSONAL INFORMATION</p>
          <label htmlFor="email" className="block font-medium mb-1">
            Email
          </label>
          <input type="text" name="email" id="email" value={profile.email} onChange={(e)=>e.target.value} className="w-full border border-gray-300 rounded-md h-10 px-3 focus:outline-none focus:ring-2 focus:ring-gray-500"/>
        </div>

        <div>
          <button type="submit" className="bg-indigo-900 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition-colors">
            Update
          </button>
        </div>
      </form>
    </div>
  </>
  );
}
