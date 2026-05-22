import { useState, useRef } from 'react'
import './index.css'

export default function VideoGallery({ videos }) {

  const [activeIndex, setActiveIndex] = useState(0)
  const videoRef = useRef(null)

  if (!videos || videos.length === 0) {
    return null
  }

  function handleVideoSelect(index) {
    setActiveIndex(index)
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.load()
    }
  }

  return (
    <div className="videogallery">

      <h3 className="videogallery-title">Room Videos</h3>

      <div className="videogallery-player">
        <video
          ref={videoRef}
          controls
          className="videogallery-video"
          key={activeIndex}
        >
          <source src={videos[activeIndex]} />
          Your browser does not support video.
        </video>
      </div>

      {videos.length > 1 && (
        <div className="videogallery-list">
          {videos.map((video, index) => (
            <div
              key={index}
              className={`videogallery-item ${activeIndex === index ? 'active' : ''}`}
              onClick={() => handleVideoSelect(index)}
            >
              <span className="videogallery-icon">▶</span>
              <span>Video {index + 1}</span>
            </div>
          ))}
        </div>
      )}

    </div>
  )
}