import Card from "./components/card/Card";
import Navbar from "./components/navbar/Navbar";

let App = () => {
  return (
    <>
      <Navbar/>
      <Card/>
      <p>advantage: each class is imported as a unique identifier, so there is no risk of class name collisions. This allows for better modularity and maintainability of styles in larger projects.</p>
    </>
  )
}

export default App;