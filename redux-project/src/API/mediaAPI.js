import axios from "axios";
const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY;
const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY;


export async function fetchUnsplashImages(query, page = 1, per_page = 20) {

  if (!query || !query.trim()) return null
    const response = await axios.get("https://api.unsplash.com/search/photos", {
        params: { query, page, per_page },
        headers: {
            Authorization: `Client-ID ${UNSPLASH_KEY}`
        }

    })
    // console.log(response.data);
    return response.data;
}


// videos

export async function fetchVideos(query, page = 1, per_page = 15) {
    const response = await axios.get("https://api.pexels.com/v1/videos/search", {
        params: { query, page, per_page },
        headers: {
            Authorization: PEXELS_KEY
        }

    })
    console.log("this is for fexel videos", response.data);
    return response.data.videos;
}

