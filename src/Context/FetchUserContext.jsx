import React, { createContext, useContext, useEffect, useState } from 'react';
import { AuthUserContext } from './AuthContextAPI';
import { doc, onSnapshot } from 'firebase/firestore';
import { __DB } from '../Backend/firebaseconfig';

//& Step-1 Create context for the backend user
export let BackendUserContext = createContext(null);

const FetchUserContext = ({children}) => {
    let { authUser } = useContext(AuthUserContext);
    let uid = authUser?.uid;

    let [userData, setUserData] = useState();
    

    useEffect(() => {
        if (!uid) {
            return
        }
        let fetchProfile = () => {
            let user_details_ref = doc(__DB, "user_details", uid);
            onSnapshot(user_details_ref, (userInfo) => {
                if (userInfo.exists()) {
                    setUserData(userInfo?.data());
                } else {
                    console.log("User profile data not found");
                }
            })
        }
        fetchProfile();
    }, [uid])


    //^ [uid] -> Dependency array : Whenever uid is present, it will fetch the data.
    return (
        <BackendUserContext.Provider value={{userData}}>
            {children}
        </BackendUserContext.Provider>

    )
}

export default FetchUserContext;