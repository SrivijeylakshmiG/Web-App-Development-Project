import React from 'react'
import ProfileSidebar from './ProfileSidebar'
import ProfileContent from './ProfileContent'

const ProfileContainer = () => {
  return (
    <section className="flex w-[100%] bg-gray-900">
        <ProfileSidebar/>
        <ProfileContent/>
    </section>
  )
}

export default ProfileContainer