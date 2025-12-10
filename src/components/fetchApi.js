import { useState, useEffect } from 'react'

const API_URL = '/api/playroom-release-carousel.json'

export function fetchApi() {
  const [data, setData] = useState(null)

  useEffect(() => {
    fetch(API_URL)
      .then(response => response.json())
      .then(json => setData(json))
  }, [])

  return data
}
