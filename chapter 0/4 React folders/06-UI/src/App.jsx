import Section1 from "./components/Section1/section1";
import Section2 from "./components/Section2/section2";

let App = () => {
  const array = [
    {
      img: "https://images.unsplash.com/photo-1521898284481-a5ec348cb555?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Non, excepturi.",
      color: "royalblue",
      tag: "Satisfied",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      color: "lightseagreen",
      intro:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, nobis?",
      tag: "Underserved",
    },
    {
      img: "https://images.unsplash.com/photo-1498758536662-35b82cd15e29?q=80&w=2576&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      color: "orange",
      intro:
        "lorem1 ipsum dolor sit amet consectetur adipisicing elit. Asperiores, nobis?",
      tag: "Underbanked",
    },
    {
      img: "https://images.unsplash.com/photo-1600275669439-14e40452d20b?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      color: "pink",
      intro:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. In, minima?",
      tag: "Underwear",
    },
    {
      img: "https://images.unsplash.com/photo-1748785826435-83c5062a5737?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro:
        "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Perferendis, alias.",
      color: "black",
      tag: "Average",
    },
  ];

  return (
    <>
      <Section1 users={array} />
      <Section2 />
    </>
  );
};

export default App;

