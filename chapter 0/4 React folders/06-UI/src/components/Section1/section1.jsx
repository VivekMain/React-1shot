import Navbar from "./navbar";
import Page1centre from "./page1centre";

let Section1 = (props) => {
  return (
    <>
      <div className="h-screen w-full ">
        <Navbar />
        <Page1centre User={props.users} />
      </div>
    </>
  );
};

export default Section1;
