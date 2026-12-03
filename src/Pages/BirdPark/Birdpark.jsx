import React from 'react'
import Birdparkhero from './Birdparkhero'
import BirdParkHeroSection from './BirdParkHeroSection'
import Birdparkfirst from './Birdparkfirst'
import BirdParkAbout from './BirdParkAbout'
import BirdParkAttractions from './BirdParkAttractions'
import BirdParkGallery from './BirdParkGallery'
import BirdParkVisit from './BirdParkVisit'

function Birdpark() {
  return (
    <div>
      

        <BirdParkHeroSection />
        {/* <Birdparkfirst /> */}
        <BirdParkAbout />
        {/* <BirdParkAttractions />
        <BirdParkGallery /> */}
        <BirdParkVisit />
    </div>
  )
}

export default Birdpark