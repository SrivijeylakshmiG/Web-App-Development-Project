import { sendPasswordResetEmail } from 'firebase/auth';
import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { IoMdEye, IoMdEyeOff, IoMdPerson } from 'react-icons/io'
import { NavLink, useNavigate } from 'react-router-dom'
import { __AUTH } from '../Backend/FirebaseConfig';
import Spinner from '../Helper/Spinner';

const ResetPassword = () => {
    let navigate = useNavigate();
    let [email , setEmail] = useState("");
    let [isLoading , setIsLoading] = useState(false);

    let handleInputChange = (e) =>{
        let value = e.target.value;
        setEmail(value);
    }

    let handleSubmit = async (e) =>{
        e.preventDefault();
        setIsLoading(true);
        try {
            //* Reset password functionality provided by the file
            await sendPasswordResetEmail(__AUTH , email)
            toast.success(`Password reset link has been sent to your registered email ${email}`);
            navigate("/auth/login");
        } catch (error) {
            toast.error(error.code.slice(5));
        }setIsLoading(false); 
    };
  return (
      <section className="text-white w-[100vw] min-h-[90vh] flex justify-center items-center ">
            <article className="w-[30%] bg-gray-900 p-5 rounded-xl">
              <header className="text-center text-2xl font-bold py-3">
                <h1>Reset Password</h1>
              </header>
              <form onSubmit={handleSubmit}>
                <div className="flex flex-col mb-1 p-3 relative">
                  <label htmlFor="email" className="font-semibold text-lg mb-2">Email:</label>
                  <input type="email" id="email" placeholder="Enter your email" className="outline-none border-gray-500 p-1 rounded-lg" name="email" onChange={handleInputChange} value={email} />
                  <span className="absolute bottom-[20px] right-[20px] text-lg cursor-pointer"><IoMdPerson/></span>
                </div>
                <div className="flex flex-col mb-1 p-3">
                  <button className="bg-blue-700 py-2 text-lg cursor-pointer font-semibold hover:bg-blue-800">Reset Password</button>
                </div>
                <div className="flex justify-center items-center">
                  <NavLink to={"/auth/login"} className="hover:text-blue-500 hover:underline">Cancel</NavLink>
                </div>
              </form>
            </article>
            {isLoading && (<section className="w-[100%] h-[100vh] bg-black/50 fixed">
          <Spinner/>
          </section>)}
          </section>
  )
}

export default ResetPassword