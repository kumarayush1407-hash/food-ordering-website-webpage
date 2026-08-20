import { CDN_URL } from "../utils/constants";
const Restaurantcard = ({ resData }) => {
  const info=resData?.info;
  if(!info) return null;
  const{cloudinaryImageId,name,cuisines,avgRating,costForTwo,sla}=info;
  return (
    <div className="res-card" style={{ backgroundColor: "#c3b9b9" }}>
      <img
        className="res-logo"
        alt="res-logo"
        src={CDN_URL + cloudinaryImageId}
      />
      <h3>{name}</h3>
      <h4>{cuisines?.join(", ")}</h4>
      <h4>⭐{avgRating } rating</h4>
      <h4>{costForTwo } </h4>
      <h4>{sla?.deliveryTime} minutes</h4>
    </div>
  );
};
export default Restaurantcard;