import React, { useContext } from 'react'
import AlbumLandingContent from './AlbumLandingContent';
import { GlobalAudioPlayer } from '../Context/AudioPlayerContext';
import AlbumLandingSidebar from './AlbumLandingsidebar';
import CustomAudioPlayer from 'react-pro-audio-player';



const AlbumLandingContainer = () => {
  let {songs,setSongs, isPlaying, setIsPlaying, currentSongIndex, setCurrentSongIndex} = useContext(GlobalAudioPlayer );
  return (
    <section className='w-[100vw] h-[calc(100vh-70px)] flex text-white '>
        <AlbumLandingSidebar/>
        <AlbumLandingContent/>
        {
          currentSongIndex !== null && (
          <div className='w-full fixed bottom-0'>
            <CustomAudioPlayer
            songs={songs}
            isPlaying={isPlaying}
            currentSongIndex={currentSongIndex}
            onPlayPauseChange={setIsPlaying}
            onSongChange={setCurrentSongIndex}
            songUrlKey="songFile"
            songNameKey="songTitle"
            songThumbnailKey="songThumbnail" 
            songSingerKey="Singer"
          /></div>)
        }
    </section>
  )
}

export default AlbumLandingContainer;