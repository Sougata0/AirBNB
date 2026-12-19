import React from 'react'
import {fetchPhotos} from './api/mediaApi'
import { fetchVideos } from './api/mediaApi'

const App = () => {
  return (
    <div className=''>
      <button 
        className='py-2 px-4 bg-amber-50 font-black rounded-xl mt-5 ml-5'
        onClick={async()=>{

          const res = await fetchPhotos('cat');

          console.log(res.data);

        }}
      >Get Image</button>

      <button 
        className='py-2 px-4 bg-amber-50 font-black rounded-xl mt-5 ml-5'
        onClick={async()=>{

          const res = await fetchVideos('cat');

          console.log(res.data.videos);

        }}
      >Get Videos</button>
    </div>
    
  )
}

export default App
