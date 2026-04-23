import React from 'react'
import { BiSolidAlbum } from 'react-icons/bi'
import { GiHamburgerMenu } from 'react-icons/gi'
import { NavLink } from 'react-router-dom'

const AlbumLandingsidebar = () => {
  return (
    <aside className='basis-[15%] bg-gray-950 min-h-[calc(100vh-70px)]'>
        <nav className='w-full px-5 py-3'>
            <ul className='w-full flex flex-col'>
                <li className='py-2 px-6 bg-rose-500 rounded flex items-center gap-2 mb-3'>
                    <span className='text-xl'><GiHamburgerMenu/></span>
                    <span className='text-md'>Explore</span>
                </li>
                <li>
                    <NavLink to={"/"} end className={({isActive}) => `${isActive ? "bg-blue-600 hover:bg-blue-700" : ""} py-2 px-6 hover:bg-blue-600 cursor-pointer flex items-center gap-2 rounded ` }>
                        <BiSolidAlbum/>
                        <span className='text-md'>Popular Albums</span>
                    </NavLink>
                </li>
            </ul>
        </nav>
    </aside>
  )
}

export default AlbumLandingsidebar