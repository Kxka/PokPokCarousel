import React, { useEffect } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { DotButton, useDotButton } from './DotButton'
import { fetchApi } from './fetchApi'
import CarouselCard from './CarouselCard'
import Arrow from './Arrow'
import '../styles/embla.css'

const Carousel = () => {

  const data = fetchApi()

  // loop: false - don't loop back to start
  // skipSnaps: false - animate through all slides when clicking far dots
  const options = { loop: false, skipSnaps: false }

  //Video carousel 
  const [emblaRef, emblaApi] = useEmblaCarousel(options)
  // Text carousel
  const [textEmblaRef, textEmblaApi] = useEmblaCarousel(options)

  // Dot button 
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi)

  // Sync text carousel with video carousel
  useEffect(() => {
    if (!emblaApi || !textEmblaApi) return

    const sync = () => textEmblaApi.scrollTo(emblaApi.selectedScrollSnap())
    emblaApi.on('select', sync)
  }, [emblaApi, textEmblaApi])

  if (!data) return null

  return (
    <section className="embla">
      <div className="embla__main-container">
        <Arrow />

        <div className="embla__frame-container">
          <img src="/assets/ipad_frame.png" alt="iPad frame" className="embla__ipad-frame" />

          {/* Connect video carousel to Embla */}
          <div className="embla__viewport" ref={emblaRef}>
            <div className="embla__container">
              {/* Render all slides from API data */}
              {data.map((slide, index) => (
                <div className="embla__slide" key={index}>
                  <CarouselCard slide={slide} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="embla__controls">
        <div className="embla__dots">
          {scrollSnaps.map((_, index) => (
            <DotButton
              key={index}
              onClick={() => onDotButtonClick(index)} // Navigate to clicked slide
              className={`embla__dot ${index === selectedIndex ? 'embla__dot--selected' : ''}`} // Highlight current dot
            />
          ))}
        </div>
      </div>

      {/* Connect text carousel to Embla */}
      <div className="embla__text-carousel">
        <div className="embla__text-viewport" ref={textEmblaRef}>
          <div className="embla__text-container">
            {/* Render text for all slides */}
            {data.map((slide, index) => (
              <div className="embla__text-slide" key={index}>
                <div className="embla__footer">
                  {slide.is_new && <span className="new-badge">New</span>}
                  <h3 className="slide-title">{slide.title}</h3>
                  <p className="slide-description">{slide.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Carousel
