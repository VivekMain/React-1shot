let Card=(props)=>{


// We get props in the form of object here.
console.log(props.name);
console.log(props.age);


  return (
    <>

        <div className="cards-wrapper">  
          <div className="card">

          {/* Image */}
          <div className="card-img">
          <img src={props.img} alt={props.name} />
          </div>

          <h3>{props.role}</h3>
          <h1>{props.name}</h1>

          <p className="tags">
          <span>Contract</span>
          <span>Remote</span>
          </p>

          <div className="bottom">
          <p className="salary">$100/hr</p>
          <button>Apply now</button>
          </div>

          </div>
        </div>

    </>
  )
}


export default Card;