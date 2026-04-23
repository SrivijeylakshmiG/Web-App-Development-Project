import React from 'react'
import AdminSidebar from './AdminSidebar';
import AdminContent from './AdminContent';

const AdminContainer = () => {
  return (
    <section className='text-white w-[100%] flex bg-gray-900'>
        <AdminSidebar/>
        <AdminContent/>
    </section>
  )
}

export default AdminContainer;
