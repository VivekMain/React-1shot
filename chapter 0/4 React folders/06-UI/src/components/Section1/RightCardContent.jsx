import { ArrowRight } from "phosphor-react";

let Rightcardcontent = (props) => {
  const data = props.data;

  return (
    <>
      <div className="p-7  absolute top-0 left-0 h-full w-full  flex flex-col justify-between">
        <h2 className="h-10 w-10 text-xl font-semibold rounded-4xl bg-white flex justify-center items-center">
          1
        </h2>
        <div>
          <p className="text-shadow-2xs text-xl leading-relaxed text-white my-10">
            {data.intro}
          </p>

          <div className="flex justify-between">
            <button
              className="text-white bg-blue-500 font-medium px-8 py-2 rounded-full"
            >
              {data.tag}
            </button>
            <button className="text-white bg-blue-500 font-medium px-2 py-2 rounded-full">
              <ArrowRight size={30} weight="bold" color="white" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Rightcardcontent;
