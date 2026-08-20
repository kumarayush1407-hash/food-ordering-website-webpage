import Restaurantcard from "./Restaurantcard";

import { useState } from "react";
import resList from "../utils/mockdata";
const Body =() =>{
    const[ListOfRestaurant, setListOfRestaurant]=useState(resList);
    return (
        <div className ="body">
            <div className="filter">
                <button
                 className="filter-btn"
                  onClick={()=>{
                    const filteredList=ListOfRestaurant.filter(
                        (res)=>res.info.avgRatingString>4.3 );
                    setListOfRestaurant(filteredList);
                    }}
                > TOP RATED RESTAURANTS </button>
            </div> 
        <div className= "res-container">
         {ListOfRestaurant.map((restaurant,) => (
          <Restaurantcard key ={restaurant.info.id}resData={restaurant}/> 
          ))}
        </div>
        </div>
        );
        
};

export default Body;

 