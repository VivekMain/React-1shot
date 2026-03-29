import { Bookmark } from "lucide-react";

function Card(props) {
  return (
    <div className="card">

      <div className="top">
        <img src={props.brandLogo} alt="company logo" />
        <button>
          Save <Bookmark size={12} color="grey"/>
        </button>
      </div>

      <div className="center">
        <h2>
          {props.companyName} <span>{props.datePosted}</span>
        </h2>

        <h3>{props.post}</h3>

        <h4>{props.tag1}</h4>
        <h4>{props.tag2}</h4>
      </div>

      <div className="bottom">
        <h3>{props.pay}</h3>
        <p>{props.location}</p>
        <button>Apply Now</button>
      </div>

    </div>
  );
}

export default Card;