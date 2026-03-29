import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css' 
import card1 from './components/card'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>





      <h1>App</h1>

      <div className="card">
        <h1>Vivek</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Corporis, voluptatem!</p>
        </div>  
      <div className="card">
        <h1>Vivek</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Corporis, voluptatem!</p>
        </div>  


        {/* we use componenets instead of writing card again and again here, we directly import things(components) here */}
        {/* components are reusable functions */}
        {/* Eg */}
        
        {card1()}
        {card1()}
        {card1()}
        {card1()}
        {card1()}
        {card1()}
        {card1()}
        {card1()}
        {card1()}
        {card1()}
        {card1()}


        {/* To make component dynamic we use, props drilling (props) */}

    </>
  )
}

export default App
