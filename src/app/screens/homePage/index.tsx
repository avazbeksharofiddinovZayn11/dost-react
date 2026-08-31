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

import ProductService from "../../services/ProductService";
import { Product } from "../../../libs/types/product";
import { ProductCollection } from "../../../libs/enums/product.enum";

import "../../../css/home.css";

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
  const dispatch = useDispatch();

  const {
    setfeaturedStyles,
    setshopByCategory,
    setsetCollection,
    setsaleProduct,
  } = actionDispatch(dispatch);

  useEffect(() => {
    const productService = new ProductService();

    productService
      .getProducts({
        page: 1,
        limit: 8,
        order: "productRating",
      })
      .then((data) => {
        setfeaturedStyles(data);
      })
      .catch((err) => {
        console.log("FEATURED STYLES ERROR:", err);
      });

    productService
      .getProducts({
        page: 1,
        limit: 12,
        order: "createdAt",
      })
      .then((data) => {
        setshopByCategory(data);
      })
      .catch((err) => {
        console.log("SHOP BY CATEGORY ERROR:", err);
      });

    productService
      .getProducts({
        page: 1,
        limit: 4,
        order: "createdAt",
        productCollection: ProductCollection.SET,
      })
      .then((data) => {
        setsetCollection(data);
      })
      .catch((err) => {
        console.log("SET COLLECTION ERROR:", err);
      });

    productService
      .getProducts({
        page: 1,
        limit: 8,
        order: "createdAt",
        isSale: true,
      })
      .then((data) => {
        setsaleProduct(data);
      })
      .catch((err) => {
        console.log("SALE PRODUCTS ERROR:", err);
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
