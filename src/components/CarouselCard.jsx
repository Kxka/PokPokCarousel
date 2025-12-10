import React from 'react'
import '../styles/carousel-card.css'

const CarouselCard = ({ slide }) => {
  return (
    <div className="card-video-wrapper">
      <video
        src={slide.video_url}
        className="slide-video"
        playsInline
        muted
        loop
        autoPlay
      />
    </div>
  )
}

export default CarouselCard
