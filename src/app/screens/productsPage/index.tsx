import { useEffect } from "react";
import { Route, Switch, useRouteMatch } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";

import Products from "./Products";
import ChosenProduct from "./ChosenProduct";

import ProductService from "../../services/ProductService";
import { setProducts } from "./slice";

import "../../../css/products.css";

const actionDispatch = (dispatch: Dispatch) => ({
  setProducts: (data: any[]) =>
    dispatch(setProducts(data)),
});

export default function ProductsPage() {
  const products = useRouteMatch();

  const { setProducts } = actionDispatch(
    useDispatch()
  );

  useEffect(() => {
    const productService = new ProductService();

    productService
      .getProducts({
        page: 1,
        limit: 12,
        order: "createdAt",
      })
      .then((data) => {
        console.log("PRODUCTS:", data);
        setProducts(data);
      })
      .catch((err) => {
        console.log("PRODUCTS ERROR:", err);
      });
  }, [setProducts]);

  return (
    <div className="products-page">
      <Switch>
        <Route
          exact
          path={`${products.path}/:productId`}
        >
          <ChosenProduct />
        </Route>

        <Route exact path={products.path}>
          <Products />
        </Route>
      </Switch>
    </div>
  );
}