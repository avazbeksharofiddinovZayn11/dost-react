import { Route, Switch, useRouteMatch } from "react-router-dom";
import Products from "./Products";
import ChosenProduct from "./ChosenProduct";
import "../../../css/products.css";

export default function ProductsPage() {
  const products = useRouteMatch();

  return (
    <div className="products-page">
      <Switch>
        <Route exact path={`${products.path}/:productId`}>
          <ChosenProduct />
        </Route>

        <Route exact path={products.path}>
          <Products />
        </Route>
      </Switch>
    </div>
  );
}