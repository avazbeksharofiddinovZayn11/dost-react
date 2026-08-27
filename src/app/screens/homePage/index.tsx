import React from "react";
import Statistics from "./ServiceFeatures";
import PopularDishes from "./FeaturedStyles";
import NewDishes from "./ShopByCategory";
import SetCollection from "./SetCollection";
import ActiveUsers from "./ActiveUsers";
import Events from "./Events";
import { Divider } from "@mui/material";

export default function HomePage() {
  return (
    <div className={"homepage"}>
      <Statistics />
      <Divider
        sx={{ width: "100%", height: "1px", backgroundColor: "#d2d0cb" }}
      />
      <PopularDishes />
      <Divider
        sx={{ width: "100%", height: "1px", backgroundColor: "#d2d0cb" }}
      />

      <NewDishes />
      <Divider
        sx={{ width: "100%", height: "1px", backgroundColor: "#d2d0cb" }}
      />

      <SetCollection />
      <Divider
        sx={{ width: "100%", height: "1px", backgroundColor: "#d2d0cb" }}
      />

      <ActiveUsers />
      <Divider
        sx={{ width: "100%", height: "1px", backgroundColor: "#d2d0cb" }}
      />

      <Events />
    </div>
  );
}
