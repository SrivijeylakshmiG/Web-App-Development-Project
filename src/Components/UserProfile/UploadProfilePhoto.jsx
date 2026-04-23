import { updateProfile } from 'firebase/auth';
import React, { useContext, useState } from 'react'
import toast from 'react-hot-toast';
import { AuthUserContext } from '../../Context/AuthContextAPI';
import { useNavigate } from 'react-router-dom';

const UploadProfilePhoto = () => {
    let authUser = useContext(AuthUserContext)
    let navigate = useNavigate()
    let [photoFile , setPhotoFile] = useState("");
    let [photoPreview, setPhotoPreview] = useState(null);

    let handleFileInputChange = (e) =>{
        let file = e.target.files[0];
        setPhotoFile(file);
        // console.log(file);
        //* URL.createObjectURL(file) URL is a constructor
       setPhotoPreview(URL.createObjectURL(file)) 
    }

    let handleSubmit = async (e) =>{
        e.preventDefault();
        try {

            if(!photoFile){
                toast.error("Please select a file before uploading");
                return;
            }

        //* Converting image into binary data
        // FormData() -> API
        let fileData = new FormData();
        fileData.append("file",photoFile);
        fileData.append("upload_preset" , "music-application");
        fileData.append("cloud_name", "");

        //* Upload your binary data to the cloudinary
        let response = await fetch("https://api.cloudinary.com/v1_1/dkob1sdpd/image/upload",
            {method:"POST",
            body: fileData
            });
        let result = await response.json();
        let imageUrl = result.url;

        //* Update Profile
        await updateProfile(authUser,{
            photoURL:imageUrl
        })

        toast.success("Profile Photo Updated Successfully");
        navigate("/user/profile");

        //* Update the profile
        await updateProfile()
            
        } catch (error) {
            toast.error(error.code.slice(5));
            console.log("Error while uploading",error);
        }
        

    }
  return (
    <section className="w-[100%] h-[calc(100vh-70px)] flex flex-col justify-center items-center ">
        <article className='w-[35%] bg-gray-950 flex flex-col justify-center items-center'>
            <header className='w-full'>
                <h1 className='text-3xl text-center font-bold uppercase py-6 px-4'>Upload Profile Photo</h1>
            </header>
           {photoPreview === null ? <> <div className='w-[150px] h-[150px] border rounded-full mb-3 flex justify-center items-center bg-gray-600'> No file selected
            </div>
            </> : <><img src={photoPreview} alt="" className='w-[150px] h-[150px] border rounded-full mb-3 flex justify-center items-center'/></>}
        </article>
        <main className='w-[35%] bg-gray-950'>
            <form onSubmit={handleSubmit}>
                <div className='flex flex-col justify-center my-3 px-6'>
                    <label htmlFor='profile' className='font-semibold text-lg py-2'>Upload your profile photo here</label>
                    <input type="file" name='photoFile' id='profile' className='py-2 px-4 border border-dotted file:text-black file:bg-white file:p-1 file:rounded cursor-pointer  bg-gray-800' onChange={handleFileInputChange} />
                </div>
                <div className='flex justify-center items-center mt-3 mb-5'>
                    <button className='py-2 px-6 bg-blue-700 hover:bg-blue-600 cursor-pointer text-lg font-semibold rounded-md'>Upload Profile</button>
                </div>
            </form>
        </main>
    </section>
    
  )
}

export default UploadProfilePhoto