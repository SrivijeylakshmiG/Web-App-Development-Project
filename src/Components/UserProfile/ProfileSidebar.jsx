import React from 'react'
import { NavLink } from 'react-router-dom'
import { FaUserPlus } from "react-icons/fa6";
import { MdInsertPhoto } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { MdDelete } from "react-icons/md";
import { FaUser } from "react-icons/fa";

const ProfileSidebar = () => {
  return <aside className="basis-[17%] bg-gray-950 text-white h-[calc(100vh-70px)]">
        <nav className='w-full'>
            <ul className="w-full p-5 flex-col">
                <li>
                    <NavLink to={"/user/profile"} 
                    className={({isActive}) => `${isActive ? "bg-blue-600 hover:bg-blue-700" : ""} flex items-center py-2 px-4 rounded-md mb-2 font-semibold hover:bg-blue-600`} end>
                    <span className="text-lg"><FaUser/></span>
                    <span className="pl-1.5">My Account</span>
                    </NavLink>
                </li>
                <li>
                    <NavLink to={"/user/profile/add-profile"} 
                    className={({isActive}) => `${isActive ? "bg-blue-600 hover:bg-blue-700" : ""} flex items-center py-2 px-4 rounded-md  mb-2 font-semibold hover:bg-blue-600`}>
                    <span className="text-xl"><FaUserPlus/></span>
                    <span className="pl-1.5"> Add Profile</span>
                    </NavLink>
                </li>
                <li><NavLink to={"/user/profile/upload-profile-photo"} className={({isActive}) => `${isActive ? "bg-blue-600 hover:bg-blue-700" : ""} flex items-center py-2 px-4 rounded-md  mb-2 font-semibold hover:bg-blue-600`}>
                    <span className="text-xl"><MdInsertPhoto/></span>
                    <span className="pl-1.5">Upload Profile Photo</span>
                    </NavLink>
                </li>
                <li><NavLink to={"/user/profile/change-password"} className={({isActive}) => `${isActive ? "bg-blue-600 hover:bg-blue-700" : ""} flex items-center py-2 px-4 rounded-md  mb-2 font-semibold hover:bg-blue-600`}>
                    <span className="text-xl"><RiLockPasswordFill/></span>
                    <span className="pl-1.5">Change Password</span>
                    </NavLink>
                </li>

                <li><NavLink to={"/user/profile/delete-account"} className={({isActive}) => `${isActive ? "bg-blue-600 hover:bg-blue-700" : ""} flex items-center py-2 px-4 rounded-md mb-2 font-semibold hover:bg-blue-600`}>
                    <span className="text-xl"><MdDelete/></span>
                    <span className="pl-1.5">Delete Account</span>
                    </NavLink>
                </li>
            </ul>
        </nav>
    </aside>
}

export default ProfileSidebar;