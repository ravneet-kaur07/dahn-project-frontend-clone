import axios from "axios";

const api= axios.create({
    baseURL: "http://localhost:4500",
    withCredentials: true
})

export const registerUser= async(data)=>{
    try{
        const res= await api.post('/register', data);
        return res.data;
    }catch(err){
        console.log("Error while registring the user!!", err.response.data);
    }
}

export const loginUser= async(data)=>{
    try{
        const res= await api.post('/login', data);
        return res.data;
    }catch(err){
        console.log("Error while logging in the user!!", err.response?.data||err.message)
        throw err;
    }
}

export const fetchRole= async()=>{
    try{
        const res= await api.get('/validate');
        return res.data;
    }catch(err){
        console.log("Error while fetching th euser role...");
    }
}

export const getProfile= async()=>{
    try{
        const res= await api.get('/profile');
        return res.data;
    }catch(err){
        console.log("Error while fetching the profile data");
    }
}

// export const updateProfile= async(data)=>{
//     try{
//         const res= await api.patch('/profile/update');
//         return res.data;
//     }catch(err){
//         console.log("Error while updating the user");
//     }
// }