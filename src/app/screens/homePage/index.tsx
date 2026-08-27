import React from "react";
import ServiceFeatures from "./ServiceFeatures";
import FeaturedStyles from "./FeaturedStyles";
import ShopByCategory from "./ShopByCategory";
import SetCollection from "./SetCollection";
import SaleProdutc from "./SaleProdutc";
import Events from "./Events";
import { Divider } from "@mui/material";

export default function HomePage() {
  return (
    <div className={"homepage"}>
      <Divider
        sx={{ width: "100%", height: "1px", backgroundColor: "#d2d0cb" }}
      />
      <FeaturedStyles />
      <Divider
        sx={{ width: "100%", height: "1px", backgroundColor: "#d2d0cb" }}
      />

      <ShopByCategory />
      <Divider
        sx={{ width: "100%", height: "1px", backgroundColor: "#d2d0cb" }}
      />

      <SetCollection />
      <Divider
        sx={{ width: "100%", height: "1px", backgroundColor: "#d2d0cb" }}
      />
      <SaleProdutc />
      <Divider
        sx={{ width: "100%", height: "1px", backgroundColor: "#d2d0cb" }}
      />
      <ServiceFeatures />
      <Divider
        sx={{ width: "100%", height: "1px", backgroundColor: "#d2d0cb" }}
      />

      <Events />
    </div>
  );
}
