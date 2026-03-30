//HEADER
// .......LOGO,NAVIGATION BUTTON
// BODY
// .......SEARCH BAR, RESTAURANTS
// ...................Reastaurant card- img,name star rating
// FOOTER
// ........COPYRIGHTS, LINKS, ADDRESS, CONTACT DETAILS

import React from "react";
import React from "react";

import ReactDOM from "react-dom/client";
import "./food.css";

const Header = () => {
    return (
        <div className="header">
            <div className="Logo-container">
            <img className="logo"
             src="https://graphicsfamily.com/wp-content/uploads/edd/2021/06/Editable-Photoshop-Food-Logo-Design-PNG-Transparent.png"/>
            
            </div>
            <div className="Navigation "> 
                <ul>
                    <li> HOME</li>
                    <li>ABOUT US</li>
                    <li> CONTACT US</li>
                    <li>CART</li>
                </ul>

            </div>
        </div>
    )
}
const Restaurantcard = ({ resData }) => {
  const info=resData?.info;
  if(!info) return null;
  const{cloudinaryImageId,name,cuisines,avgRating,costForTwo,sla}=resData.info;
  return (
    <div className="res-card" style={{ backgroundColor: "#c3b9b9" }}>
      <img
        className="res-logo"
        alt="res-logo"
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/" +
         cloudinaryImageId
        }
      />

      <h3>{name}</h3>
      <h4>{cuisines?.join(", ")}</h4>
      <h4>⭐{avgRating } rating</h4>
      <h4>{costForTwo } </h4>
      <h4>{sla?.deliveryTime} minutes</h4>
    </div>
  );
};
const resList=  [
                                    {
                                        "info": {
                                            "id": "81230",
                                            "name": "KFC",
                                            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/1/8/c3355d59-4cb0-4dfc-82b0-02e9decd120f_81230.JPG",
                                            "locality": "Siromtoli",
                                            "areaName": "Kanka",
                                            "costForTwo": "₹450 for two",
                                            "cuisines": [
                                                "Burgers",
                                                "Fast Food",
                                                "Rolls & Wraps"
                                            ],
                                            "avgRating": 4.5,
                                            "parentId": "547",
                                            "avgRatingString": "4.5",
                                            "totalRatingsString": "15K+",
                                            "sla": {
                                                "deliveryTime": 39,
                                                "lastMileTravel": 8.9,
                                                "serviceability": "SERVICEABLE",
                                                "slaString": "35-40 mins",
                                                "lastMileTravelString": "8.9 km",
                                                "iconType": "ICON_TYPE_EMPTY"
                                            },
                                            "availability": {
                                                "nextCloseTime": "2026-03-30 01:00:00",
                                                "opened": true
                                            },
                                            "badges": {},
                                            "isOpen": true,
                                            "type": "F",
                                            "badgesV2": {
                                                "entityBadges": {
                                                    "imageBased": {},
                                                    "textBased": {},
                                                    "textExtendedBadges": {}
                                                }
                                            },
                                            "aggregatedDiscountInfoV3": {
                                                "header": "50% OFF",
                                                "discountTag": "FLAT DEAL"
                                            },
                                            "differentiatedUi": {
                                                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                                                "differentiatedUiMediaDetails": {
                                                    "lottie": {},
                                                    "video": {}
                                                }
                                            },
                                            "reviewsSummary": {},
                                            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                                            "restaurantOfferPresentationInfo": {},
                                            "externalRatings": {
                                                "aggregatedRating": {
                                                    "rating": "--"
                                                }
                                            },
                                            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                                        },
                                        "analytics": {
                                            "context": "seo-data-67aedadc-86d1-489b-bb31-894e100d2941"
                                        },
                                        "cta": {
                                            "link": "https://www.swiggy.com/city/ranchi/kfc-siromtoli-kanka-rest81230",
                                            "type": "WEBLINK"
                                        }
                                    },
                                    {
                                        "info": {
                                            "id": "80227",
                                            "name": "Pizza Hut",
                                            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/2/12/633b3d42-de71-45fb-90fe-9c2ff23f0313_80227.JPG",
                                            "locality": "Hinoo",
                                            "areaName": "Hinoo",
                                            "costForTwo": "₹350 for two",
                                            "cuisines": [
                                                "Pizzas"
                                            ],
                                            "avgRating": 4.3,
                                            "parentId": "721",
                                            "avgRatingString": "4.3",
                                            "totalRatingsString": "9.3K+",
                                            "sla": {
                                                "deliveryTime": 34,
                                                "lastMileTravel": 6.3,
                                                "serviceability": "SERVICEABLE",
                                                "slaString": "30-35 mins",
                                                "lastMileTravelString": "6.3 km",
                                                "iconType": "ICON_TYPE_EMPTY"
                                            },
                                            "availability": {
                                                "nextCloseTime": "2026-03-30 02:00:00",
                                                "opened": true
                                            },
                                            "badges": {},
                                            "isOpen": true,
                                            "type": "F",
                                            "badgesV2": {
                                                "entityBadges": {
                                                    "imageBased": {},
                                                    "textBased": {},
                                                    "textExtendedBadges": {}
                                                }
                                            },
                                            "aggregatedDiscountInfoV3": {
                                                "header": "60% OFF",
                                                "subHeader": "UPTO ₹110"
                                            },
                                            "differentiatedUi": {
                                                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                                                "differentiatedUiMediaDetails": {
                                                    "lottie": {},
                                                    "video": {}
                                                }
                                            },
                                            "reviewsSummary": {},
                                            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                                            "restaurantOfferPresentationInfo": {},
                                            "externalRatings": {
                                                "aggregatedRating": {
                                                    "rating": "4.1",
                                                    "ratingCount": "1.5K+"
                                                },
                                                "source": "GOOGLE",
                                                "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
                                            },
                                            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                                        },
                                        "analytics": {
                                            "context": "seo-data-67aedadc-86d1-489b-bb31-894e100d2941"
                                        },
                                        "cta": {
                                            "link": "https://www.swiggy.com/city/ranchi/pizza-hut-hinoo-rest80227",
                                            "type": "WEBLINK"
                                        }
                                    },
                                    {
                                        "info": {
                                            "id": "798559",
                                            "name": "Burger King",
                                            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/18/d587796d-b68c-46a4-81e8-afb7bf39d5a0_798559.jpg",
                                            "locality": "Mall of Ranchi",
                                            "areaName": "Ratu Road",
                                            "costForTwo": "₹350 for two",
                                            "cuisines": [
                                                "Burgers",
                                                "American"
                                            ],
                                            "avgRating": 4.3,
                                            "parentId": "166",
                                            "avgRatingString": "4.3",
                                            "totalRatingsString": "2.8K+",
                                            "sla": {
                                                "deliveryTime": 44,
                                                "lastMileTravel": 13,
                                                "serviceability": "SERVICEABLE",
                                                "slaString": "40-45 mins",
                                                "lastMileTravelString": "13.0 km",
                                                "iconType": "ICON_TYPE_EMPTY"
                                            },
                                            "availability": {
                                                "nextCloseTime": "2026-03-30 01:00:00",
                                                "opened": true
                                            },
                                            "badges": {},
                                            "isOpen": true,
                                            "type": "F",
                                            "badgesV2": {
                                                "entityBadges": {
                                                    "imageBased": {},
                                                    "textBased": {},
                                                    "textExtendedBadges": {}
                                                }
                                            },
                                            "aggregatedDiscountInfoV3": {
                                                "header": "ITEMS",
                                                "subHeader": "AT ₹59"
                                            },
                                            "differentiatedUi": {
                                                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                                                "differentiatedUiMediaDetails": {
                                                    "lottie": {},
                                                    "video": {}
                                                }
                                            },
                                            "reviewsSummary": {},
                                            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                                            "restaurantOfferPresentationInfo": {},
                                            "externalRatings": {
                                                "aggregatedRating": {
                                                    "rating": "--"
                                                }
                                            },
                                            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                                        },
                                        "analytics": {
                                            "context": "seo-data-67aedadc-86d1-489b-bb31-894e100d2941"
                                        },
                                        "cta": {
                                            "link": "https://www.swiggy.com/city/ranchi/burger-king-mall-of-ratu-road-rest798559",
                                            "type": "WEBLINK"
                                        }
                                    },
                                    {
                                        "info": {
                                            "id": "524726",
                                            "name": "La Pino'z Pizza",
                                            "cloudinaryImageId": "ahhcwa16aobkppegbnfa",
                                            "locality": "Dangartoli",
                                            "areaName": "Lalpur",
                                            "costForTwo": "₹450 for two",
                                            "cuisines": [
                                                "Pizzas"
                                            ],
                                            "avgRating": 4.1,
                                            "parentId": "4961",
                                            "avgRatingString": "4.1",
                                            "totalRatingsString": "2.8K+",
                                            "sla": {
                                                "deliveryTime": 41,
                                                "lastMileTravel": 12.1,
                                                "serviceability": "SERVICEABLE",
                                                "slaString": "40-45 mins",
                                                "lastMileTravelString": "12.1 km",
                                                "iconType": "ICON_TYPE_EMPTY"
                                            },
                                            "availability": {
                                                "nextCloseTime": "2026-03-30 02:00:00",
                                                "opened": true
                                            },
                                            "badges": {},
                                            "isOpen": true,
                                            "type": "F",
                                            "badgesV2": {
                                                "entityBadges": {
                                                    "imageBased": {},
                                                    "textBased": {},
                                                    "textExtendedBadges": {}
                                                }
                                            },
                                            "aggregatedDiscountInfoV3": {
                                                "header": "ITEMS",
                                                "subHeader": "AT ₹99"
                                            },
                                            "differentiatedUi": {
                                                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                                                "differentiatedUiMediaDetails": {
                                                    "lottie": {},
                                                    "video": {}
                                                }
                                            },
                                            "reviewsSummary": {},
                                            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                                            "restaurantOfferPresentationInfo": {},
                                            "externalRatings": {
                                                "aggregatedRating": {
                                                    "rating": "--"
                                                }
                                            },
                                            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                                        },
                                        "analytics": {
                                            "context": "seo-data-67aedadc-86d1-489b-bb31-894e100d2941"
                                        },
                                        "cta": {
                                            "link": "https://www.swiggy.com/city/ranchi/la-pinoz-pizza-dangartoli-lalpur-rest524726",
                                            "type": "WEBLINK"
                                        }
                                    },
                                    {
                                        "info": {
                                            "id": "727850",
                                            "name": "The Belgian Waffle Co.",
                                            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/1/17/f4e5645e-5495-42de-80e9-c91fe954f9d7_727850.JPG",
                                            "locality": "52 Circular road",
                                            "areaName": "LALPUR",
                                            "costForTwo": "₹200 for two",
                                            "cuisines": [
                                                "Waffle",
                                                "Desserts",
                                                "Ice Cream"
                                            ],
                                            "avgRating": 4.7,
                                            "veg": true,
                                            "parentId": "2233",
                                            "avgRatingString": "4.7",
                                            "totalRatingsString": "1.9K+",
                                            "sla": {
                                                "deliveryTime": 43,
                                                "lastMileTravel": 11.8,
                                                "serviceability": "SERVICEABLE",
                                                "slaString": "40-45 mins",
                                                "lastMileTravelString": "11.8 km",
                                                "iconType": "ICON_TYPE_EMPTY"
                                            },
                                            "availability": {
                                                "nextCloseTime": "2026-03-30 03:30:00",
                                                "opened": true
                                            },
                                            "badges": {
                                                "imageBadges": [
                                                    {
                                                        "imageId": "v1695133679/badges/Pure_Veg111.png",
                                                        "description": "pureveg"
                                                    }
                                                ]
                                            },
                                            "isOpen": true,
                                            "type": "F",
                                            "badgesV2": {
                                                "entityBadges": {
                                                    "imageBased": {
                                                        "badgeObject": [
                                                            {
                                                                "attributes": {
                                                                    "description": "pureveg",
                                                                    "imageId": "v1695133679/badges/Pure_Veg111.png"
                                                                }
                                                            }
                                                        ]
                                                    },
                                                    "textBased": {},
                                                    "textExtendedBadges": {}
                                                }
                                            },
                                            "aggregatedDiscountInfoV3": {
                                                "header": "30% OFF",
                                                "subHeader": "UPTO ₹75"
                                            },
                                            "differentiatedUi": {
                                                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                                                "differentiatedUiMediaDetails": {
                                                    "lottie": {},
                                                    "video": {}
                                                }
                                            },
                                            "reviewsSummary": {},
                                            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                                            "restaurantOfferPresentationInfo": {},
                                            "externalRatings": {
                                                "aggregatedRating": {
                                                    "rating": "--"
                                                }
                                            },
                                            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                                        },
                                        "analytics": {
                                            "context": "seo-data-67aedadc-86d1-489b-bb31-894e100d2941"
                                        },
                                        "cta": {
                                            "link": "https://www.swiggy.com/city/ranchi/the-belgian-waffle-co-52-circular-road-lalpur-rest727850",
                                            "type": "WEBLINK"
                                        }
                                    },
                                    {
                                        "info": {
                                            "id": "550947",
                                            "name": "Biryani Badshah",
                                            "cloudinaryImageId": "fr96100irdixfiwivmg2",
                                            "locality": "Shukla Colony",
                                            "areaName": "Hinoo",
                                            "costForTwo": "₹350 for two",
                                            "cuisines": [
                                                "Biryani",
                                                " Hyderabadi",
                                                " Andhra",
                                                " Lucknowi",
                                                " Kolkata",
                                                " Desserts",
                                                "Beverages"
                                            ],
                                            "avgRating": 4.3,
                                            "parentId": "10703",
                                            "avgRatingString": "4.3",
                                            "totalRatingsString": "1.4K+",
                                            "sla": {
                                                "deliveryTime": 31,
                                                "lastMileTravel": 6.4,
                                                "serviceability": "SERVICEABLE",
                                                "slaString": "30-35 mins",
                                                "lastMileTravelString": "6.4 km",
                                                "iconType": "ICON_TYPE_EMPTY"
                                            },
                                            "availability": {
                                                "nextCloseTime": "2026-03-30 02:00:00",
                                                "opened": true
                                            },
                                            "badges": {},
                                            "isOpen": true,
                                            "type": "F",
                                            "badgesV2": {
                                                "entityBadges": {
                                                    "imageBased": {},
                                                    "textBased": {},
                                                    "textExtendedBadges": {}
                                                }
                                            },
                                            "aggregatedDiscountInfoV3": {
                                                "header": "60% OFF",
                                                "subHeader": "UPTO ₹120",
                                                "headerTypeV2": "HEADER_TYPE_V2_TOP_UP",
                                                "secondaryDiscountCallout": "+ EXTRA ₹30 OFF"
                                            },
                                            "differentiatedUi": {
                                                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                                                "differentiatedUiMediaDetails": {
                                                    "lottie": {},
                                                    "video": {}
                                                }
                                            },
                                            "reviewsSummary": {},
                                            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                                            "restaurantOfferPresentationInfo": {},
                                            "externalRatings": {
                                                "aggregatedRating": {
                                                    "rating": "--"
                                                }
                                            },
                                            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                                        },
                                        "analytics": {
                                            "context": "seo-data-67aedadc-86d1-489b-bb31-894e100d2941"
                                        },
                                        "cta": {
                                            "link": "https://www.swiggy.com/city/ranchi/biryani-badshah-shukla-colony-hinoo-rest550947",
                                            "type": "WEBLINK"
                                        }
                                    },
                                    {
                                        "info": {
                                            "id": "550943",
                                            "name": "Bikkgane Biryani",
                                            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/12/4/68c6099e-337e-44ec-ac54-158374825fba_550943.JPG",
                                            "locality": "Shukla Colony",
                                            "areaName": "Doranda",
                                            "costForTwo": "₹350 for two",
                                            "cuisines": [
                                                "Biryani",
                                                " Hyderabadi",
                                                " Andhra",
                                                " Lucknowi",
                                                " Kolkata",
                                                " Desserts",
                                                "Beverages"
                                            ],
                                            "avgRating": 4.4,
                                            "parentId": "5070",
                                            "avgRatingString": "4.4",
                                            "totalRatingsString": "8.2K+",
                                            "sla": {
                                                "deliveryTime": 37,
                                                "lastMileTravel": 6.4,
                                                "serviceability": "SERVICEABLE",
                                                "slaString": "35-40 mins",
                                                "lastMileTravelString": "6.4 km",
                                                "iconType": "ICON_TYPE_EMPTY"
                                            },
                                            "availability": {
                                                "nextCloseTime": "2026-03-30 02:00:00",
                                                "opened": true
                                            },
                                            "badges": {},
                                            "isOpen": true,
                                            "type": "F",
                                            "badgesV2": {
                                                "entityBadges": {
                                                    "imageBased": {},
                                                    "textBased": {},
                                                    "textExtendedBadges": {}
                                                }
                                            },
                                            "aggregatedDiscountInfoV3": {
                                                "header": "65% OFF",
                                                "subHeader": "UPTO ₹126"
                                            },
                                            "differentiatedUi": {
                                                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                                                "differentiatedUiMediaDetails": {
                                                    "lottie": {},
                                                    "video": {}
                                                }
                                            },
                                            "reviewsSummary": {},
                                            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                                            "restaurantOfferPresentationInfo": {},
                                            "externalRatings": {
                                                "aggregatedRating": {
                                                    "rating": "--"
                                                }
                                            },
                                            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                                        },
                                        "analytics": {
                                            "context": "seo-data-67aedadc-86d1-489b-bb31-894e100d2941"
                                        },
                                        "cta": {
                                            "link": "https://www.swiggy.com/city/ranchi/bikkgane-biryani-shukla-colony-doranda-rest550943",
                                            "type": "WEBLINK"
                                        }
                                    },
                                    {
                                        "info": {
                                            "id": "305806",
                                            "name": "Barbeque Nation",
                                            "cloudinaryImageId": "fljsgmkksgs8msgwj7bw",
                                            "locality": "Circular Road",
                                            "areaName": "Lalpur",
                                            "costForTwo": "₹600 for two",
                                            "cuisines": [
                                                "North Indian",
                                                "Barbecue",
                                                "Kebabs",
                                                "Biryani",
                                                "Street Food",
                                                "Snacks"
                                            ],
                                            "avgRating": 4.2,
                                            "parentId": "2438",
                                            "avgRatingString": "4.2",
                                            "totalRatingsString": "2.2K+",
                                            "sla": {
                                                "deliveryTime": 48,
                                                "lastMileTravel": 12,
                                                "serviceability": "SERVICEABLE",
                                                "slaString": "45-55 mins",
                                                "lastMileTravelString": "12.0 km",
                                                "iconType": "ICON_TYPE_EMPTY"
                                            },
                                            "availability": {
                                                "nextCloseTime": "2026-03-30 01:00:00",
                                                "opened": true
                                            },
                                            "badges": {
                                                "imageBadges": [
                                                    {
                                                        "imageId": "newg.png",
                                                        "description": "Gourmet"
                                                    }
                                                ]
                                            },
                                            "isOpen": true,
                                            "type": "F",
                                            "badgesV2": {
                                                "entityBadges": {
                                                    "imageBased": {
                                                        "badgeObject": [
                                                            {
                                                                "attributes": {
                                                                    "description": "Gourmet",
                                                                    "imageId": "newg.png"
                                                                }
                                                            }
                                                        ]
                                                    },
                                                    "textBased": {},
                                                    "textExtendedBadges": {}
                                                }
                                            },
                                            "aggregatedDiscountInfoV3": {
                                                "header": "65% OFF",
                                                "subHeader": "UPTO ₹126"
                                            },
                                            "differentiatedUi": {
                                                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                                                "differentiatedUiMediaDetails": {
                                                    "lottie": {},
                                                    "video": {}
                                                }
                                            },
                                            "reviewsSummary": {},
                                            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                                            "restaurantOfferPresentationInfo": {},
                                            "externalRatings": {
                                                "aggregatedRating": {
                                                    "rating": "--"
                                                }
                                            },
                                            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                                        },
                                        "analytics": {
                                            "context": "seo-data-67aedadc-86d1-489b-bb31-894e100d2941"
                                        },
                                        "cta": {
                                            "link": "https://www.swiggy.com/city/ranchi/barbeque-nation-circular-road-lalpur-rest305806",
                                            "type": "WEBLINK"
                                        }
                                    },
                                    {
                                        "info": {
                                            "id": "342031",
                                            "name": "Biryani By Kilo",
                                            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2024/12/4/ccac56cc-0b47-4d9a-84fd-4f8ff98f3c97_342031.JPG",
                                            "locality": "Kutchery Road",
                                            "areaName": "Ahirtoli",
                                            "costForTwo": "₹499 for two",
                                            "cuisines": [
                                                "Biryani",
                                                "Hyderabadi",
                                                "North Indian",
                                                "Kebabs",
                                                "Mughlai",
                                                "Desserts"
                                            ],
                                            "avgRating": 4.3,
                                            "parentId": "130",
                                            "avgRatingString": "4.3",
                                            "totalRatingsString": "10K+",
                                            "sla": {
                                                "deliveryTime": 43,
                                                "lastMileTravel": 11.3,
                                                "serviceability": "SERVICEABLE",
                                                "slaString": "40-45 mins",
                                                "lastMileTravelString": "11.3 km",
                                                "iconType": "ICON_TYPE_EMPTY"
                                            },
                                            "availability": {
                                                "nextCloseTime": "2026-03-30 01:00:00",
                                                "opened": true
                                            },
                                            "badges": {
                                                "imageBadges": [
                                                    {
                                                        "imageId": "newg.png",
                                                        "description": "Gourmet"
                                                    }
                                                ]
                                            },
                                            "isOpen": true,
                                            "type": "F",
                                            "badgesV2": {
                                                "entityBadges": {
                                                    "imageBased": {
                                                        "badgeObject": [
                                                            {
                                                                "attributes": {
                                                                    "description": "Gourmet",
                                                                    "imageId": "newg.png"
                                                                }
                                                            }
                                                        ]
                                                    },
                                                    "textBased": {},
                                                    "textExtendedBadges": {}
                                                }
                                            },
                                            "aggregatedDiscountInfoV3": {
                                                "header": "65% OFF",
                                                "subHeader": "UPTO ₹126"
                                            },
                                            "differentiatedUi": {
                                                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                                                "differentiatedUiMediaDetails": {
                                                    "lottie": {},
                                                    "video": {}
                                                }
                                            },
                                            "reviewsSummary": {},
                                            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                                            "restaurantOfferPresentationInfo": {},
                                            "externalRatings": {
                                                "aggregatedRating": {
                                                    "rating": "--"
                                                }
                                            },
                                            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                                        },
                                        "analytics": {
                                            "context": "seo-data-67aedadc-86d1-489b-bb31-894e100d2941"
                                        },
                                        "cta": {
                                            "link": "https://www.swiggy.com/city/ranchi/biryani-by-kilo-kutchery-road-ahirtoli-rest342031",
                                            "type": "WEBLINK"
                                        }
                                    },
                                    {
                                        "info": {
                                            "id": "126294",
                                            "name": "UBQ-Meals,Thalis & Bowls",
                                            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/7/10/8fbb122b-4f8f-4fc3-abf4-baf818e22b46_126294.JPG",
                                            "locality": "Circular Road",
                                            "areaName": "Lalpur",
                                            "costForTwo": "₹300 for two",
                                            "cuisines": [
                                                "North Indian",
                                                "Kebabs",
                                                "Barbecue",
                                                "Biryani",
                                                "Street Food",
                                                "Snacks"
                                            ]},"info": {
                                            "id": "404176",
                                            "name": "Sangam Burger And Rolls",
                                            "cloudinaryImageId": "s92wr4k1esv3j1rldgmh",
                                            "locality": "Purulia Road",
                                            "areaName": "Lalpur",
                                            "costForTwo": "₹200 for two",
                                            "cuisines": [
                                                "Burgers",
                                                "Chinese"
                                            ],
                                            "avgRating": 4.2,
                                            "parentId": "254418",
                                            "avgRatingString": "4.2",
                                            "totalRatingsString": "1.7K+",
                                            "sla": {
                                                "deliveryTime": 49,
                                                "lastMileTravel": 11.4,
                                                "serviceability": "SERVICEABLE",
                                                "slaString": "45-55 mins",
                                                "lastMileTravelString": "11.4 km",
                                                "iconType": "ICON_TYPE_EMPTY"
                                            },
                                            "availability": {
                                                "nextCloseTime": "2026-03-30 04:00:00",
                                                "opened": true
                                            },
                                            "badges": {},
                                            "isOpen": true,
                                            "type": "F",
                                            "badgesV2": {
                                                "entityBadges": {
                                                    "imageBased": {},
                                                    "textBased": {},
                                                    "textExtendedBadges": {}
                                                }
                                            },
                                            "aggregatedDiscountInfoV3": {
                                                "header": "ITEMS",
                                                "subHeader": "AT ₹49"
                                            },
                                            "differentiatedUi": {
                                                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                                                "differentiatedUiMediaDetails": {
                                                    "lottie": {},
                                                    "video": {}
                                                }
                                            },
                                            "reviewsSummary": {},
                                            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                                            "restaurantOfferPresentationInfo": {},
                                            "externalRatings": {
                                                "aggregatedRating": {
                                                    "rating": "--"
                                                }
                                            },
                                            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                                        },
                                        "analytics": {
                                            "context": "seo-data-67aedadc-86d1-489b-bb31-894e100d2941"
                                        },
                                        "cta": {
                                            "link": "https://www.swiggy.com/city/ranchi/sangam-burger-and-rolls-purulia-road-lalpur-rest404176",
                                            "type": "WEBLINK"
                                        }
                                    },
                                    {
                                        "info": {
                                            "id": "533934",
                                            "name": "Acs - 3",
                                            "cloudinaryImageId": "zqounfqgwrzth0pd9qk2",
                                            "locality": "Ashok Nagar Road",
                                            "areaName": "Ashok Nagar",
                                            "costForTwo": "₹200 for two",
                                            "cuisines": [
                                                "American",
                                                "Burgers",
                                                "Pizzas",
                                                "Mexican"
                                            ],
                                            "avgRating": 4.3,
                                            "parentId": "455278",
                                            "avgRatingString": "4.3",
                                            "totalRatingsString": "1.3K+",
                                            "sla": {
                                                "deliveryTime": 43,
                                                "lastMileTravel": 9.8,
                                                "serviceability": "SERVICEABLE",
                                                "slaString": "40-45 mins",
                                                "lastMileTravelString": "9.8 km",
                                                "iconType": "ICON_TYPE_EMPTY"
                                            },
                                            "availability": {
                                                "nextCloseTime": "2026-03-30 03:00:00",
                                                "opened": true
                                            },
                                            "badges": {},
                                            "isOpen": true,
                                            "type": "F",
                                            "badgesV2": {
                                                "entityBadges": {
                                                    "imageBased": {},
                                                    "textBased": {},
                                                    "textExtendedBadges": {}
                                                }
                                            },
                                            "aggregatedDiscountInfoV3": {
                                                "header": "ITEMS",
                                                "subHeader": "AT ₹105"
                                            },
                                            "differentiatedUi": {
                                                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                                                "differentiatedUiMediaDetails": {
                                                    "lottie": {},
                                                    "video": {}
                                                }
                                            },
                                            "reviewsSummary": {},
                                            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                                            "restaurantOfferPresentationInfo": {},
                                            "externalRatings": {
                                                "aggregatedRating": {
                                                    "rating": "--"
                                                }
                                            },
                                            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                                        },
                                        "analytics": {
                                            "context": "seo-data-67aedadc-86d1-489b-bb31-894e100d2941"
                                        },
                                        "cta": {
                                            "link": "https://www.swiggy.com/city/ranchi/acs-3-road-ashok-nagar-rest533934",
                                            "type": "WEBLINK"
                                        }
                                    },
                                    {
                                        "info": {
                                            "id": "222953",
                                            "name": "Second Wife Restaurant",
                                            "cloudinaryImageId": "qtl7nhy0pr1th9mkrzxb",
                                            "locality": "Dangartoli",
                                            "areaName": "Purulia Road",
                                            "costForTwo": "₹300 for two",
                                            "cuisines": [
                                                "North Indian",
                                                "Chinese",
                                                "Biryani",
                                                "Kebabs"
                                            ],
                                            "avgRating": 4,
                                            "parentId": "13721",
                                            "avgRatingString": "4.0",
                                            "totalRatingsString": "18K+",
                                            "sla": {
                                                "deliveryTime": 55,
                                                "lastMileTravel": 12.2,
                                                "serviceability": "SERVICEABLE",
                                                "slaString": "50-60 mins",
                                                "lastMileTravelString": "12.2 km",
                                                "iconType": "ICON_TYPE_EMPTY"
                                            },
                                            "availability": {
                                                "nextCloseTime": "2026-03-30 03:00:00",
                                                "opened": true
                                            },
                                            "badges": {},
                                            "isOpen": true,
                                            "type": "F",
                                            "badgesV2": {
                                                "entityBadges": {
                                                    "imageBased": {},
                                                    "textBased": {},
                                                    "textExtendedBadges": {}
                                                }
                                            },
                                            "aggregatedDiscountInfoV3": {
                                                "header": "65% OFF",
                                                "subHeader": "UPTO ₹120"
                                            },
                                            "differentiatedUi": {
                                                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                                                "differentiatedUiMediaDetails": {
                                                    "lottie": {},
                                                    "video": {}
                                                }
                                            },
                                            "reviewsSummary": {},
                                            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                                            "restaurantOfferPresentationInfo": {},
                                            "externalRatings": {
                                                "aggregatedRating": {
                                                    "rating": "--"
                                                }
                                            },
                                            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                                        },
                                        "analytics": {
                                            "context": "seo-data-67aedadc-86d1-489b-bb31-894e100d2941"
                                        },
                                        "cta": {
                                            "link": "https://www.swiggy.com/city/ranchi/second-wife-restaurant-dangartoli-purulia-road-rest222953",
                                            "type": "WEBLINK"
                                        }
                                    },
                                    {
                                        "info": {
                                            "id": "358304",
                                            "name": "Cafe Bae Ranchi",
                                            "cloudinaryImageId": "qn7azskr0cm0i1e13ck5",
                                            "locality": "Kokar Road",
                                            "areaName": "Lalpur",
                                            "costForTwo": "₹400 for two",
                                            "cuisines": [
                                                "Mexican",
                                                "Italian",
                                                "Pastas",
                                                "Pizzas",
                                                "Burgers",
                                                "Chinese"
                                            ],
                                            "avgRating": 4.6,
                                            "parentId": "52417",
                                            "avgRatingString": "4.6",
                                            "totalRatingsString": "2.0K+",
                                            "sla": {
                                                "deliveryTime": 60,
                                                "lastMileTravel": 12.1,
                                                "serviceability": "SERVICEABLE",
                                                "slaString": "55-65 mins",
                                                "lastMileTravelString": "12.1 km",
                                                "iconType": "ICON_TYPE_EMPTY"
                                            },
                                            "availability": {
                                                "nextCloseTime": "2026-03-30 04:00:00",
                                                "opened": true
                                            },
                                            "badges": {
                                                "imageBadges": [
                                                    {
                                                        "imageId": "Rxawards/_CATEGORY-Chinese.png",
                                                        "description": "Delivery!"
                                                    }
                                                ]
                                            },
                                            "isOpen": true,
                                            "type": "F",
                                            "badgesV2": {
                                                "entityBadges": {
                                                    "imageBased": {
                                                        "badgeObject": [
                                                            {
                                                                "attributes": {
                                                                    "description": "Delivery!",
                                                                    "imageId": "Rxawards/_CATEGORY-Chinese.png"
                                                                }
                                                            }
                                                        ]
                                                    },
                                                    "textBased": {},
                                                    "textExtendedBadges": {}
                                                }
                                            },
                                            "aggregatedDiscountInfoV3": {
                                                "header": "ITEMS",
                                                "subHeader": "AT ₹99"
                                            },
                                            "differentiatedUi": {
                                                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                                                "differentiatedUiMediaDetails": {
                                                    "lottie": {},
                                                    "video": {}
                                                }
                                            },
                                            "reviewsSummary": {},
                                            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                                            "restaurantOfferPresentationInfo": {},
                                            "externalRatings": {
                                                "aggregatedRating": {
                                                    "rating": "--"
                                                }
                                            },
                                            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                                        },
                                        "analytics": {
                                            "context": "seo-data-67aedadc-86d1-489b-bb31-894e100d2941"
                                        },
                                        "cta": {
                                            "link": "https://www.swiggy.com/city/ranchi/cafe-bae-ranchi-kokar-road-lalpur-rest358304",
                                            "type": "WEBLINK"
                                        }
                                    },
                                    {
                                        "info": {
                                            "id": "309316",
                                            "name": "The Best Bakery",
                                            "cloudinaryImageId": "yadhqsnvdk8ygzyoeimn",
                                            "locality": "Circular Road",
                                            "areaName": "Lalpur",
                                            "costForTwo": "₹400 for two",
                                            "cuisines": [
                                                "Bakery"
                                            ],
                                            "avgRating": 4.2,
                                            "parentId": "205199",
                                            "avgRatingString": "4.2",
                                            "totalRatingsString": "14K+",
                                            "sla": {
                                                "deliveryTime": 38,
                                                "lastMileTravel": 12,
                                                "serviceability": "SERVICEABLE",
                                                "slaString": "35-40 mins",
                                                "lastMileTravelString": "12.0 km",
                                                "iconType": "ICON_TYPE_EMPTY"
                                            },
                                            "availability": {
                                                "nextCloseTime": "2026-03-30 01:00:00",
                                                "opened": true
                                            },
                                            "badges": {},
                                            "isOpen": true,
                                            "type": "F",
                                            "badgesV2": {
                                                "entityBadges": {
                                                    "imageBased": {},
                                                    "textBased": {},
                                                    "textExtendedBadges": {}
                                                }
                                            },
                                            "aggregatedDiscountInfoV3": {
                                                "header": "65% OFF",
                                                "subHeader": "UPTO ₹130"
                                            },
                                            "differentiatedUi": {
                                                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                                                "differentiatedUiMediaDetails": {
                                                    "lottie": {},
                                                    "video": {}
                                                }
                                            },
                                            "reviewsSummary": {},
                                            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                                            "restaurantOfferPresentationInfo": {},
                                            "externalRatings": {
                                                "aggregatedRating": {
                                                    "rating": "--"
                                                }
                                            },
                                            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                                        },
                                        "analytics": {
                                            "context": "seo-data-67aedadc-86d1-489b-bb31-894e100d2941"
                                        },
                                        "cta": {
                                            "link": "https://www.swiggy.com/city/ranchi/the-best-bakery-circular-road-lalpur-rest309316",
                                            "type": "WEBLINK"
                                        }
                                    },
                                    {
                                        "info": {
                                            "id": "333129",
                                            "name": "Hitchki Thela",
                                            "cloudinaryImageId": "jgoyhkdmqa5evb7rlkzx",
                                            "locality": "Eastern Mall",
                                            "areaName": "Lalpur",
                                            "costForTwo": "₹300 for two",
                                            "cuisines": [
                                                "Chinese",
                                                "Rolls & Wraps",
                                                "North Indian"
                                            ],
                                            "avgRating": 4.3,
                                            "parentId": "96206",
                                            "avgRatingString": "4.3",
                                            "totalRatingsString": "5.7K+",
                                            "sla": {
                                                "deliveryTime": 35,
                                                "lastMileTravel": 11.6,
                                                "serviceability": "SERVICEABLE",
                                                "slaString": "35-40 mins",
                                                "lastMileTravelString": "11.6 km",
                                                "iconType": "ICON_TYPE_EMPTY"
                                            },
                                            "availability": {
                                                "nextCloseTime": "2026-03-30 02:00:00",
                                                "opened": true
                                            },
                                            "badges": {
                                                "imageBadges": [
                                                    {
                                                        "imageId": "Rxawards/_CATEGORY-Chinese.png",
                                                        "description": "Delivery!"
                                                    }
                                                ]
                                            },
                                            "isOpen": true,
                                            "type": "F",
                                            "badgesV2": {
                                                "entityBadges": {
                                                    "imageBased": {
                                                        "badgeObject": [
                                                            {
                                                                "attributes": {
                                                                    "description": "Delivery!",
                                                                    "imageId": "Rxawards/_CATEGORY-Chinese.png"
                                                                }
                                                            }
                                                        ]
                                                    },
                                                    "textBased": {},
                                                    "textExtendedBadges": {}
                                                }
                                            },
                                            "aggregatedDiscountInfoV3": {
                                                "header": "65% OFF",
                                                "subHeader": "UPTO ₹120"
                                            },
                                            "differentiatedUi": {
                                                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                                                "differentiatedUiMediaDetails": {
                                                    "lottie": {},
                                                    "video": {}
                                                }
                                            },
                                            "reviewsSummary": {},
                                            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                                            "restaurantOfferPresentationInfo": {},
                                            "externalRatings": {
                                                "aggregatedRating": {
                                                    "rating": "--"
                                                }
                                            },
                                            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                                        },
                                        "analytics": {
                                            "context": "seo-data-67aedadc-86d1-489b-bb31-894e100d2941"
                                        },
                                        "cta": {
                                            "link": "https://www.swiggy.com/city/ranchi/hitchki-thela-eastern-mall-lalpur-rest333129",
                                            "type": "WEBLINK"
                                        }
                                    },
                                    {
                                        "info": {
                                            "id": "81408",
                                            "name": "Jashn The Restaurant",
                                            "cloudinaryImageId": "vwezenkxqvmo1pcjfzti",
                                            "locality": "Purulia Road",
                                            "areaName": "Purulia Road",
                                            "costForTwo": "₹350 for two",
                                            "cuisines": [
                                                "North Indian",
                                                "Chinese",
                                                "Biryani"
                                            ],
                                            "avgRating": 4.4,
                                            "parentId": "109794",
                                            "avgRatingString": "4.4",
                                            "totalRatingsString": "34K+",
                                            "sla": {
                                                "deliveryTime": 37,
                                                "lastMileTravel": 11.6,
                                                "serviceability": "SERVICEABLE",
                                                "slaString": "35-40 mins",
                                                "lastMileTravelString": "11.6 km",
                                                "iconType": "ICON_TYPE_EMPTY"
                                            },
                                            "availability": {
                                                "nextCloseTime": "2026-03-30 03:00:00",
                                                "opened": true
                                            },
                                            "badges": {},
                                            "isOpen": true,
                                            "type": "F",
                                            "badgesV2": {
                                                "entityBadges": {
                                                    "imageBased": {},
                                                    "textBased": {},
                                                    "textExtendedBadges": {}
                                                }
                                            },
                                            "aggregatedDiscountInfoV3": {
                                                "header": "65% OFF",
                                                "subHeader": "UPTO ₹120"
                                            },
                                            "differentiatedUi": {
                                                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                                                "differentiatedUiMediaDetails": {
                                                    "lottie": {},
                                                    "video": {}
                                                }
                                            },
                                            "reviewsSummary": {},
                                            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
                                            "restaurantOfferPresentationInfo": {},
                                            "externalRatings": {
                                                "aggregatedRating": {
                                                    "rating": "--"
                                                }
                                            },
                                            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY"
                                        },
                                        "analytics": {
                                            "context": "seo-data-67aedadc-86d1-489b-bb31-894e100d2941"
                                        },
                                        "cta": {
                                            "link": "https://www.swiggy.com/city/ranchi/jashn-the-restaurant-purulia-road-rest81408",
                                            "type": "WEBLINK"
                                        }
                                    }
                                ];
                                

const Body =() =>{
    return (
        <div className ="body">
        <div className = "search"> SEARCH </div> 
        <div className= "res-container">
         {resList.map((restaurant,) => (
          <Restaurantcard key ={restaurant.info.id}resData={restaurant}/> 
          ))}
        </div>
        </div>
        );
};
const   Applayout= () => {
    return (

        <div className="App">
            <Header/>
            <Body/>
             </div>
    );

};
console.log("resList", resList);
const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(<Applayout/>);
console.log(resList);