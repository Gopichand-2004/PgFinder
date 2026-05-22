import { useState, useRef } from 'react'
import './index.css'

export default function PhotoGallery({ photos }) {

  const [activeIndex, setActiveIndex] = useState(0)
  const mainRef = useRef(null)

  if (!photos || photos.length === 0) {
    return (
      <div className="gallery-empty">
        No photos available
      </div>
    )
  }

  function handleThumbClick(index) {
    setActiveIndex(index)
    mainRef.current.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest'
    })
  }

  return (
    <div className="gallery">

      <div className="gallery-main" ref={mainRef}>
        <img
          src={photos[activeIndex]}
          alt={`photo ${activeIndex + 1}`}
          className="gallery-main-img"
        />
        <span className="gallery-counter">
          {activeIndex + 1} / {photos.length}
        </span>
      </div>

      {photos.length > 1 && (
        <div className="gallery-thumbs">
          {photos.map((photo, index) => (
            <img
              key={index}
              src={photo}
              alt={`thumb ${index + 1}`}
              className={`gallery-thumb ${activeIndex === index ? 'active' : ''}`}
              onClick={() => handleThumbClick(index)}
            />
          ))}
        </div>
      )}

    </div>
  )
}