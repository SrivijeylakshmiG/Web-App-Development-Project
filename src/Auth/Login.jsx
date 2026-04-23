import React, { useState } from 'react'
import { IoMdEye, IoMdEyeOff } from 'react-icons/io';
import { NavLink, useNavigate } from 'react-router-dom';
import { IoMdPerson } from "react-icons/io";
import { signInWithEmailAndPassword } from 'firebase/auth';
import { __AUTH } from '../Backend/FirebaseConfig';
import toast from 'react-hot-toast';
import Spinner from '../Helper/Spinner';

const Login = () => {
  let navigate = useNavigate();
    let [userData , setUserData] = useState({
      email:"",
      password:"",
    });

    let [showPassword , setShowPassword] = useState(false);
    let [isLoading , setIsLoading] = useState(false);
   
    let {email , password} = userData;

    let handleInputChange = (e) =>{
      let name = e.target.name;
      let value = e.target.value;
      setUserData({...userData,[name] : value});      
    };

    let togglePassword = () =>{
      setShowPassword(!showPassword)
    };

    let handleSubmit = async (e) =>{
      e.preventDefault();
      setIsLoading(true);
      try{
        //* Sign in with email and password
        let loggedInUser = await signInWithEmailAndPassword(__AUTH , email , password);
        console.log(loggedInUser);
        if(loggedInUser.user.emailVerified === true){
          toast.success("User is logged in ");
          navigate("/");
        }else{
          toast.error("Email is yet to be verified")
        }
      }catch(error){
        toast.error(error.code.slice(5));
      }
      setIsLoading(false);
    };
  

    
    return (
      <section className="text-white w-[100vw] min-h-[90vh] flex justify-center items-center ">
        <article className="w-[30%] bg-gray-900 p-5 rounded-xl">
          <header className="text-center text-2xl font-bold py-3">
            <h1>Login</h1>
          </header>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col mb-1 p-3 relative">
              <label htmlFor="email" className="font-semibold text-lg mb-2">Email:</label>
              <input type="email" id="email" placeholder="Enter your email" className="outline-none border-gray-500 p-1 rounded-lg" name="email" value={email} onChange={handleInputChange} />
              <span className="absolute bottom-[20px] right-[20px] text-lg cursor-pointer"><IoMdPerson/></span>
            </div>
            <div className="flex flex-col mb-1 p-3 relative">
              <label htmlFor="password" className="font-semibold text-lg mb-2">Password</label>
              <input type={showPassword ? "text" : "password"} id="password" placeholder="Enter your password" className="outline-none border-gray-500 p-1 rounded-lg" name="password" value={password} onChange={handleInputChange}/>
              <span onClick={togglePassword}  className="absolute bottom-[25px] right-[20px] cursor-pointer">
                {showPassword ? <IoMdEye/> : <IoMdEyeOff/>}
              </span>
            </div>
            <div className="flex flex-col mb-1 p-3">
              <button className="bg-blue-700 py-2 text-lg cursor-pointer font-semibold hover:bg-blue-800">Login</button>
            </div>
            <div className="flex justify-center items-center mb-2">
              <NavLink to={"/auth/register"} className="hover:text-blue-500 hover:underline">Don't have an account</NavLink>
            </div>
            <div className="flex justify-center items-center">
              <NavLink to={"/auth/reset-password"} className="hover:text-blue-500 hover:underline">Forgot Password</NavLink>
            </div>
          </form>
        </article>
        {isLoading && (<section className="w-[100%] h-[100vh] bg-black/50 fixed">
          <Spinner/>
          </section>)}
      </section>
    )
  }

export default Login;