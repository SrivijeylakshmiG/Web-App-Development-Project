import React, { useContext } from 'react'
import { useLocation } from 'react-router-dom'
import { GlobalAudioPlayer } from '../context/AudioPlayerContext';


const AlbumDetails = () => {
    let location = useLocation();
    // console.log(location);

    let {
        songs,
        setSongs,
        isPlaying,
        setIsPlaying,
        currentSongIndex,
        setCurrentSongIndex,
      } = useContext(GlobalAudioPlayer);

    //? Extract the album details only from the state
    let albumData = location?.state;
    console.log("Album data",albumData);

    //? Extract the songlist from the album data
    let songList = albumData?.songs;
    console.log("Song List:",songList);

    //? Create one function which will handle the songs
    let handleSongChange = (index) => {
        setSongs(songList);
        setCurrentSongIndex(index);
        if(currentSongIndex === index){
            setIsPlaying(isPlaying)
        }else{
            setIsPlaying(true);
        }
        
    }

    
  return (
    <section className='w-full h-[100vh] flex flex-col items-center p-10'>
        {/* For Album Details */}
        <article className='w-[95%] flex gap-2 h-[400px] bg-gray-800 px-8 py-5 rounded-md hover:bg-gray-900 hover:ring-1 hover:ring-blue-600 transition-all duration-50 ease-linear'>
            {/* Left aside section - Album thumbnail */}
            <aside className='basis-[30%] h-[350px] p-1 relative h-min-[calc(100vh-70px)]'>
                <img src={albumData?.albumThumbnail} alt={albumData?.albumTitle} className='w-full h-[320px] object-cover' />
                <span className='py-1 px-3 bg-rose-600 rounded-lg absolute top-[-10px] right-[-8px]'>{albumData?.albumType}</span>
            </aside>
            {/* Right aside section - Album details*/}
            <aside className='basis-[70%] h[350px]'>
                <h1 className='text-5xl font-bold tracking-wider px-2 py-3'>{albumData?.albumTitle}</h1>
                <p className='px-2 py-1'>
                    <span className='text-lg font-semibold mr-1 text-justify'>Description</span>
                    <span className='text-gray-200 italic'>{albumData?.albumDesc}</span>
                </p>
                <p className='px-2 py-1'>
                    <span className='text-lg font-semibold mr-1 text-justify'>Release Date</span>
                    <span className='text-gray-200 italic'>{albumData?.albumReleaseDate}</span>
                </p>
                <p className='px-2 py-1'>
                    <span className='text-lg font-semibold mr-1 text-justify'>Language</span>
                    <span className='text-gray-200 italic'>{albumData?.albumLang}</span>
                </p>
                <p className='px-2 py-1'>
                    <span className='text-lg font-semibold mr-1 text-justify'>Starcast</span>
                    <span className='text-gray-200 italic'>{albumData?.albumStarscast}</span>
                </p>
                <p className='px-2 py-1'>
                    <span className='text-lg font-semibold mr-1 text-justify'>Director</span>
                    <span className='text-gray-200 italic'>{albumData?.albumDirector}</span>
                </p>
                <p className='px-2 py-1'>
                    <span className='text-lg font-semibold mr-1 text-justify'>Number of Tracks</span>
                    <span className='text-gray-200 italic'>{albumData?.albumSongsCount}</span>
                </p>
            </aside>
        </article>
        {/* Song List Container */}
        <main className='mt-5 w-full mb-8 rounded-b-md'>
            <header className='w-full'>
                <h1 className='text-2xl font-semibold py-2 px-8'>Song Collection</h1>
            </header>
            <table className='ml-8 w-[95%] mb-50'>
                <thead>
                    <tr className='bg-gray-700 rounded-t-md cursor-pointer transition-all duration-75 ease-in-out' >
                        <td className='py-2 px-3 text-lg font-semibold'>Track no</td>
                        <td className='py-2 px-3 text-lg font-semibold'>Poster</td>
                        <td className='py-2 px-3 text-lg font-semibold'>Song Name</td>
                        <td className='py-2 px-3 text-lg font-semibold'>Singers</td>
                        <td className='py-2 px-3 text-lg font-semibold'>Music Director</td>
                        <td className='py-2 px-3 text-lg font-semibold'>Duration</td>
                        <td className='py-2 px-3 text-lg font-semibold'>Size</td>
                    </tr>
                </thead>
                <tbody>
                   {
                    songList.length > 0 ? (
                        songList.map((song,index) => {
                            return(
                                <tr key={index} onClick={() => handleSongChange(index)} className='bg-gray-800 hover:bg-gray-900 cursor-pointer transition-all duration-75 ease-in-out hover:border-b-[1px] hover:border-t-[1px] hover:border-[wheat]'>
                                    <td className='text-center'>{index + 1}</td>
                                    <td className='flex justify-center items-center py-2 px-2'>
                                        <img src={song?.songThumbnail} alt={song?.songTitle} className='w-[100px] h-[100px]' />
                                    </td>
                                    <td className='px-2'>{song?.songTitle} </td>
                                    <td className='p-2'>{song?.songSingers}</td>
                                    <td className='p-2'>{song?.songMusicDirector}</td>
                                    <td className='p-2'>{song?.songDuration}</td>
                                    <td className='text-center p-2'>{song?.size}</td>
                                    <td></td>
                                    <td></td>
                                </tr>
                            )
                        })
                    ) : (<p className='text-center'>Song collection not found for this album</p>)
                   }
                </tbody>
               
            </table>
        </main>
    </section>
  )
};

export default AlbumDetails