import React, { useEffect } from 'react'
import { fetchUnsplashImages, fetchVideos } from "../API/mediaAPI";
import { useDispatch, useSelector } from 'react-redux';

const ResultGrid = () => {
  const { query, activeTab, result, loading, error } = useSelector((store) => store.search)
  const dispatch = useDispatch()


  useEffect(() => {
    if (!query || !query.trim()) return;
    const getData = async () => {
      let data

      if (activeTab == "images") {
        let res = await fetchUnsplashImages(query)
        data = res.results.map((item) => ({
          id: item.id,
          type: "images",
          title: item.alt_description,
          thumbnail: item.urls.small,
          src: item.full
        }))

      }
      if (activeTab == "videos") {
        let res = await fetchVideos(query)
        data = res.map((item) => ({
          id: item.id,
          type: "video ",
          title: item.user.name || "video",
          thumbnail: item.image,
          src: item.video_files[0].link
        }))

      }
      console.log(data)
    }
    getData()
  }, [query, activeTab])

  return (
    <>
      {/* button hata do, ab automatic call hoga */}
      {/* <p>Query: {query}</p> */}
    </>
  )
}

export default ResultGrid