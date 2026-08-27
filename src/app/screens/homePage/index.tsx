import React from "react";
import Statistics from "./ServiceFeatures";
import PopularDishes from "./FeaturedStyles";
import NewDishes from "./ShopByCategory";
import SetCollection from "./SetCollection";
import ActiveUsers from "./ActiveUsers";
import Events from "./Events";

export default function HomePage() {
  return (
  <div className={"homepage"}>
    <Statistics />
    <PopularDishes />
    <NewDishes />
    <SetCollection />
    <ActiveUsers />
    <Events />
  </div>
  )
}