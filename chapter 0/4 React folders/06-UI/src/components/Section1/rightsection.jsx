import { LogOut, MoveRight } from "lucide-react";
import RightCard from "./RightCard";

let Rightsection = (props) => {
  const dataArray = props.uSer;
  return (
    <>
      <div className=" h-full w-2/3 flex gap-5 overflow-x-scroll pb-10">
        {dataArray.map(function (val) {
          return (
            <>
              <RightCard arrayVal={val} />
            </>
          );
        })}
      </div>
    </>
  );
};

export default Rightsection;
