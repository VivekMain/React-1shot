import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/card'

function App() {
  const [count, setCount] = useState(0)

  
  return (
<>

  {/* {Card()} */}

  <Card
    img="https://i.ytimg.com/an_webp/IuQBOpDCsKQ/mqdefault_6s.webp?du=3000&sqp=CMz7mc0G&rs=AOn4CLCxoc8XgNduLEwfqMFPh2D6OejGtA"
    role="Junior UI/UX Designer"
    name="Airbnb"
  />

  <Card
    img="https://i.ytimg.com/an_webp/IuQBOpDCsKQ/mqdefault_6s.webp?du=3000&sqp=CMz7mc0G&rs=AOn4CLCxoc8XgNduLEwfqMFPh2D6OejGtA"
    role="Junior UI/UX Designer"
    name="Airbnb"
  />

  <Card
    img="https://i.ytimg.com/an_webp/IuQBOpDCsKQ/mqdefault_6s.webp?du=3000&sqp=CMz7mc0G&rs=AOn4CLCxoc8XgNduLEwfqMFPh2D6OejGtA"
    role="Junior UI/UX Designer"
    name="Airbnb"
  />

  <Card
    img="https://i.ytimg.com/an_webp/IuQBOpDCsKQ/mqdefault_6s.webp?du=3000&sqp=CMz7mc0G&rs=AOn4CLCxoc8XgNduLEwfqMFPh2D6OejGtA"
    role="Junior UI/UX Designer"
    name="Airbnb"
  />

</>
  )
}

export default App
