let Card=(userInfo)=>{
    console.log(userInfo);
    
    return(
            <div className="card">
                    <img src={userInfo.img} alt="broken" />
                    <h1>{userInfo.name} , {userInfo.age}</h1>
                    {/* <h2</h2> */}
                    <h3>Freelancer, MERN Developer</h3>
                    <button>View Profile</button>
            </div>
        )
}


export default Card;