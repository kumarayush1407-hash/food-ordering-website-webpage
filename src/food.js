import React from "react";
import ReactDOM from "react-dom/client";
import "./food.css";
import Header from "./component/Header";
import Body from "./component/Body";
import Restaurantcard from "./component/Restaurantcard";

const   Applayout= () => {
    return (

        <div className="App">
            <Header/>
            <Body/>
             </div>
    );
};

const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(<Applayout/>);

