import React, { useEffect } from "react";
import { Divider } from "@mui/material";
import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";

import ServiceFeatures from "./ServiceFeatures";
import FeaturedStyles from "./FeaturedStyles";
import ShopByCategory from "./ShopByCategory";
import SetCollection from "./SetCollection";
import SaleProdutc from "./SaleProdutc";

import {
  setfeaturedStyles,
  setshopByCategory,
  setsetCollection,
  setsaleProduct,
} from "./slice";

import { Product } from "../../../libs/types/product";
import ProductService from "../../services/ProductService";

const actionDispatch = (dispatch: Dispatch) => ({
  setfeaturedStyles: (data: Product[]) =>
    dispatch(setfeaturedStyles(data)),

  setshopByCategory: (data: Product[]) =>
    dispatch(setshopByCategory(data)),

  setsetCollection: (data: Product[]) =>
    dispatch(setsetCollection(data)),

  setsaleProduct: (data: Product[]) =>
    dispatch(setsaleProduct(data)),
});

export default function HomePage() {
  const {
    setfeaturedStyles,
    setshopByCategory,
    setsetCollection,
    setsaleProduct,
  } = actionDispatch(useDispatch());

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
        console.log("FEATURED STYLES ERROR:", err);
      });

    product
      .getProducts({
        page: 1,
        limit: 8,
        order: "createdAt",
      })
      .then((data) => {
        console.log("SHOP BY CATEGORY:", data);
        setshopByCategory(data);
      })
      .catch((err) => {
        console.log("SHOP BY CATEGORY ERROR:", err);
      });

    product
      .getProducts({
        page: 1,
        limit: 4,
        order: "productViews",
      })
      .then((data) => {
        console.log("SET COLLECTION:", data);
        setsetCollection(data);
      })
      .catch((err) => {
        console.log("SET COLLECTION ERROR:", err);
      });

    product
      .getProducts({
        page: 1,
        limit: 8,
        order: "createdAt",
      })
      .then((data) => {
        console.log("SALE PRODUCT:", data);
        setsaleProduct(data);
      })
      .catch((err) => {
        console.log("SALE PRODUCT ERROR:", err);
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

