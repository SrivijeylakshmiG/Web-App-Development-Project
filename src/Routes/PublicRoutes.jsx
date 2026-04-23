import React, { useContext } from 'react'
import { AuthUserContext } from '../Context/AuthContextAPI';
import { Navigate } from 'react-router-dom';

const PublicRoutes = () => {
  let {authUser} = useContext(AuthUserContext);
  
    //? This is for Login , Register and Reset Password
    if(authUser != null){
      return <Navigate to={"/user/profile"}/>
    }else{
      return <>{children}</>
    }
  
}

export default PublicRoutes