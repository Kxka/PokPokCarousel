import React, { useEffect, useState } from 'react'


export const useDotButton = (emblaApi) => {

  const [selectedIndex, setSelectedIndex] = useState(0) 
  const [scrollSnaps, setScrollSnaps] = useState([])    

  // Click handler to go to specific slide
  const onDotButtonClick = (index) => {
    if (emblaApi) emblaApi.scrollTo(index)
  }

  useEffect(() => {
    if (!emblaApi) return

    setScrollSnaps(emblaApi.scrollSnapList())
    //intial index
    setSelectedIndex(emblaApi.selectedScrollSnap())

    // Update index when on click 
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap())
    emblaApi.on('select', onSelect)

  }, [emblaApi])

  // Return current index, all slide positions, and click handler
  return { selectedIndex, scrollSnaps, onDotButtonClick }
}


// Reusable dot button 
export const DotButton = (props) => {
  return <button type="button" {...props} />
}
