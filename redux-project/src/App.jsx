import React from 'react'
import Searchbar from './component/searchbar'
import Tab from './component/tabs'
import ResultGrid from './component/resultGrid'

// import {fetchUnsplashImages, fetchVideos} from "./API/mediaAPI"

const App = () => {
  return (
    <>
      <Searchbar />
      <Tab />
      <ResultGrid />

    </>
  )
}

export default App