import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom';
import { AuthUserContext } from '../../Context/AuthContextAPI';
import { IoLogOutOutline } from "react-icons/io5";
import { BackendUserContext } from '../../Context/FetchUserContext';

const Menu = () => {
    let {authUser , logout} = useContext(AuthUserContext);
    console.log(authUser);

    let {userData} = useContext(BackendUserContext);
    let role = userData?.role;
    console.log(role);
    

   //* This is for the unknown user
    let AnonymousUser = () =>{
        return <>
             <li>
                <NavLink to={"/auth/login"}  className={({isActive})=>`${isActive ? "bg-blue-700" :  "" } px-4 py-2 hover:bg-blue-700 rounded-lg cursor-pointer`}>Login</NavLink>
            </li>
            <li>
                <NavLink to={"/auth/register"}  className={({isActive})=>`${isActive ? "bg-blue-700" :  "" } px-4 py-2 hover:bg-blue-700 rounded-lg cursor-pointer`}>Register</NavLink>
            </li>
            </>

    };

   //* This is for the authenticated user
    let AuthenticatedUser = () =>{
        return  <>
        {role === "admin" && (<li><NavLink to={"/admin"} end className={({isActive})=>`${isActive ? "bg-blue-700" :  "" } px-4 py-2 hover:bg-blue-700 rounded-lg cursor-pointer flex gap-2 items-center`}>Admin</NavLink></li>)}
            <li>
                <NavLink to={"/user/profile"}  className={({isActive})=>`${isActive ? "bg-blue-700" :  "" } px-4 py-2 hover:bg-blue-700 rounded-lg cursor-pointer flex gap-2 items-center`}>
                <span>{authUser?.displayName}</span>
                <img src={authUser?.photoURL} alt="" className="w-[25px] h-[25px] rounded-lg cursor-pointer"/>
                </NavLink>
            </li>
            <li>
                <button onClick={() => logout()} className={ `px-4 py-2 hover:bg-red-700 rounded-lg cursor-pointer flex items-center gap-2`}>
                    <span>Logout</span>
                    <span><IoLogOutOutline/></span>
                </button>
            </li>
        </>
        
    }
  return (
    <aside className="basis-[35%] h-[70px] ">
        <ul className="w-full h-[70px] flex justify-evenly items-center">
            <li>
                <NavLink  to={"/"} className={({isActive})=>`${isActive ? "bg-blue-700" :  "" } px-4 py-2 hover:bg-blue-700 rounded-lg cursor-pointer`}>Home</NavLink>
            </li>
            {authUser === null ? <AnonymousUser/> : <AuthenticatedUser/>}
        </ul>
    </aside>
  )
}

export default Menu;