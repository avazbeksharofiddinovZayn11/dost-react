import { Route, Switch } from "react-router-dom";

import HomePage from "./screens/homePage";
import ProductsPage from "./screens/productsPage";
import OrdersPage from "./screens/ordersPage/OrdersPage";
import UserPage from "./userPage";
import WishlistPage from "./userPage/wishlist";

import HomeNavbar from "./components/headers/HomeNavbar";
import OtherNavbar from "./components/headers/OtherNavbar";
import Footer from "./components/footer";
import HelpPage from "./screens/helpPage";

import useBasket from "./hooks/useBasket";

import "../css/app.css";
import "../css/navbar.css";
import "../css/other.css";
import "../css/help.css";
import "../css/order.css";
import "../css/footer.css";
import "../css/home.css";
import "../css/category.css";
import "../css/set-collec.css";
import "../css/sale.css";
import "../css/statistik.css";
import "../css/products.css";
import "../css/chosen_p.css";
import "../css/wishlist.css";
import "../css/users.css";

export default function App() {
  const { cartItems, onAdd, onRemove, onDelete, onDeleteAll } = useBasket();

  return (
    <>
      <OtherNavbar
        cartItems={cartItems}
        onAdd={onAdd}
        onRemove={onRemove}
        onDelete={onDelete}
        onDeleteAll={onDeleteAll}
      />

      <Switch>
        <Route exact path='/'>
          <HomeNavbar
            cartItems={cartItems}
            onAdd={onAdd}
            onRemove={onRemove}
            onDelete={onDelete}
            onDeleteAll={onDeleteAll}
          />

          <HomePage />
        </Route>

        <Route path='/products'>
          <ProductsPage onAdd={onAdd} />
        </Route>

        <Route path='/orders'>
          <OrdersPage />
        </Route>

        <Route exact path='/member-page'>
          <UserPage />
        </Route>

        <Route exact path='/wishlist'>
          <WishlistPage />
        </Route>

        <Route path='/help'>
          <HelpPage />
        </Route>
      </Switch>

      <Footer />
    </>
  );
}
