import React, { useEffect } from "react";
import ServiceFeatures from "./ServiceFeatures";
import FeaturedStyles from "./FeaturedStyles";
import ShopByCategory from "./ShopByCategory";
import SetCollection from "./SetCollection";
import SaleProdutc from "./SaleProdutc";
import { Divider } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { createSelector } from "reselect";
import { setfeaturedStyles } from "./slice";
import { retrievefeaturedStyles } from "./selector";
import { Product } from "../../../libs/types/product";
import ProductService from "../../services/ProductService";

const actionDispatch = (dispatch: Dispatch) => ({
  setfeaturedStyles: (data: Product[]) =>
    dispatch(setfeaturedStyles(data)),
});

const featuredStylesRetriever = createSelector(
  retrievefeaturedStyles,
  (featuredStyles) => ({
    featuredStyles,
  })
);

export default function HomePage() {
  const { setfeaturedStyles } = actionDispatch(useDispatch());
  const { featuredStyles } = useSelector(
    featuredStylesRetriever
  );

  useEffect(() => {
    const product = new ProductService();

    product
      .getProducts({
        page: 1,
        limit: 4,
        order: "productViews",
      })
      .then((data) => {
        console.log("FEATURED STYLES:", data);
        setfeaturedStyles(data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="homepage">
      <Divider
        sx={{
          width: "100%",
          height: "1px",
          backgroundColor: "#d2d0cb",
        }}
      />

      <FeaturedStyles />

      <Divider
        sx={{
          width: "100%",
          height: "1px",
          backgroundColor: "#d2d0cb",
        }}
      />

      <ShopByCategory />

      <Divider
        sx={{
          width: "100%",
          height: "1px",
          backgroundColor: "#d2d0cb",
        }}
      />

      <SetCollection />

      <Divider
        sx={{
          width: "100%",
          height: "1px",
          backgroundColor: "#d2d0cb",
        }}
      />

      <SaleProdutc />

      <Divider
        sx={{
          width: "100%",
          height: "1px",
          backgroundColor: "#d2d0cb",
        }}
      />

      <ServiceFeatures />

      <Divider
        sx={{
          width: "100%",
          height: "1px",
          backgroundColor: "#d2d0cb",
        }}
      />
    </div>
  );
}

