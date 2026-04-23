import React, { useContext } from 'react'
import { AuthUserContext } from '../Context/AuthContextAPI';

const Home = () => {
  let {authUser} = useContext(AuthUserContext);
  console.log(authUser);
  
  return (
    <div className="text-white text-3xl py-70 flex justify-center items-center">Home Page</div>
  )
}

export default Home;