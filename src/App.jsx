import React from 'react'
import {fetchPhotos} from './api/mediaApi'

const App = () => {
  return (
    <div className=''>
      <button 
      className='py-2 px-4 bg-amber-50 font-black rounded-xl mt-5 ml-5'
      onClick={()=>{
        fetchPhotos('cat');
      }}
      >
        Click Me
      </button>
    </div>
    
  )
}

export default App
