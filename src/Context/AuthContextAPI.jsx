import { onAuthStateChanged, signOut } from 'firebase/auth';
import React, {createContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { __AUTH } from '../Backend/firebaseconfig';

//* Create context for the user
export let AuthUserContext = createContext(null || {});

const AuthContextAPI = ({children}) => {
    let [authUser, setAuthUser] = useState(null || {});

    useEffect(() => {
        onAuthStateChanged(__AUTH, (userInfo) => {
            if (userInfo?.emailVerified === true) {
                window.localStorage.setItem("UserToken", userInfo?.accessToken)
                setAuthUser(userInfo);
            }else{
                setAuthUser(null);
                window.localStorage.removeItem("UserToken");
            }
        })
    },[]);

    //* Login functionality
    let logout = async () =>{
        try {
            await signOut(__AUTH);
            window.localStorage.removeItem("UserToken");
            toast.success("Logged out successfully");
            setTimeout(() =>{
                window.location.assign("/");
            },1000)
        } catch (error) {
            toast.error(error.code.slice(5));
            
        }
    }
    return (<AuthUserContext.Provider value={{authUser, logout}}>
        {children}
    </AuthUserContext.Provider>)
};

export default AuthContextAPI;