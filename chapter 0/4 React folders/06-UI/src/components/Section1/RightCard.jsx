import Rightcardcontent from "./RightCardContent";

let RightCard = (props) => {
  const data = props.arrayVal;

  return (
    <>
      <div className="h-full w-80 bg-red-500 rounded-4xl overflow-hidden relative  shrink-0">
        <img
          className="h-full w-full object-cover overflow-hidden"
          src={data.img}
          alt=""
        />

        <Rightcardcontent data={data} />
      </div>
    </>
  );
};

export default RightCard;
