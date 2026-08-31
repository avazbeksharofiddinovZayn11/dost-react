import { Route, Switch, useRouteMatch } from "react-router-dom";
import Products from "./Products";
import ChosenProduct from "./ChosenProduct";
import { CartItem } from "../../../libs/types/search";

interface ProductsPageProps {
  onAdd: (item: CartItem) => void;
}

export default function ProductsPage({
  onAdd,
}: ProductsPageProps) {
  const products = useRouteMatch();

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
          <Products onAdd={onAdd} />
        </Route>
      </Switch>
    </div>
  );
}