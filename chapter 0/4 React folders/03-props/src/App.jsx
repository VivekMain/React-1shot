import Card from "./components(props)/card";


function App(){
  return(
    <>
    
    
      <div className="cardContainer">
        <Card 
        name='vivek'  age={22}  img="https://images.unsplash.com/photo-1520262494112-9fe481d36ec3?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        />
        <Card name='sarthak' age={19} img="https://i.ytimg.com/an_webp/Q5TqsetwCoE/mqdefault_6s.webp?du=3000&sqp=CL3bwM0G&rs=AOn4CLCIWAULoUO7bAMCTrdLUr02nhG3cg"/>
        <Card name="king" age={20} img=""/>
        
            {/* <h1>Topic : props</h1> */}
      </div>

    </>
  )
}

export default App;