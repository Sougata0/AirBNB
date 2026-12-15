import axios from 'axios'

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY

export async function fetchPhotos(query,page=10,per_page=20){
    const res = await axios.get('https://api.unsplash.com/photos',{
        params:{query, page, per_page},
        headers: {Authorization:`Client-ID ${UNSPLASH_KEY}`}
    })

    console.log(res);
}