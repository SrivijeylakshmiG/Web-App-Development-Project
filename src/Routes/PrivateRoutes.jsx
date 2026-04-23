import React, {useContext } from 'react'
import { AuthUserContext } from '../Context/AuthContextAPI'
import { Navigate } from 'react-router-dom';

const PrivateRoutes = ({children}) => {
  let {authUser} = useContext(AuthUserContext);

  //? This is forProfile Container
  if(authUser != null){
    return <Navigate to={"/auth/login"}/>
  }else{
   return <>{children}</>
  }

}

export default PrivateRoutes