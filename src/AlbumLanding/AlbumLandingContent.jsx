import React, { useContext } from 'react'
import { Outlet } from 'react-router-dom'


const AlbumLandingContent = () => {
  
  return (
    <div className='bg-gray-900 basis-[85%] h-[calc(100vh-70px)]'>
        <Outlet/>
    </div>
  )
}

export default AlbumLandingContent;