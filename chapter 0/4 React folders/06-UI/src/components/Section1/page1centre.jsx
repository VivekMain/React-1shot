import Leftsection from "./leftsection";
import Rightsection from "./rightsection";

let page1content = (props) => {
  return (
    <>
      <div className="py-7 px-10  w-full h-[90vh] flex gap-5 ">
        <Leftsection />
        <Rightsection uSer={props.User} />
      </div>
    </>
  );
};

export default page1content;
