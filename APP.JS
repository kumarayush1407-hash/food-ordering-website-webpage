
import React from "react";
import ReactDOM from "react-dom/client";
//React.createElement => OBJECT => HTMLelement render
//js code can be written btw{}

//JSX   html like syntax or XML
const Title = ()=>( <h1 id="heading"> Hello React from jsx🚀</h1>
);
const number=10000;
const HeadingComponet=() =>(
     <div id="container">
     
          <h2>{number}</h2>  
          <Title/>
          <h1 className="heading"> NAMASTE REACT FUNCTIONAL COMPONENT</h1>
     </div>
);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<HeadingComponet/>);