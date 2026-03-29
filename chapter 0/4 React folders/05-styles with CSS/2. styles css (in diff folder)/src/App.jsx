import Card  from "./components/Card";
import Navbar from "./components/Navbar";

let App = () => {
  return (
    <>
      <Navbar />
      <h1>2.</h1>
      <h1>style in different folder</h1>
      <Card/>
      <p>Disadvantage: button of css going from one to another</p>
    </>
  )
}

export default App;