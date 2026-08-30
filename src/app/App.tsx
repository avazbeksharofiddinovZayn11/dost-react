import { Route, Switch } from "react-router-dom";
import HomePage from "./screens/homePage";
import ProductsPage from "./screens/productsPage";
import OrdersPage from "./screens/ordersPage/OrdersPage";
import UserPage from "./userPage";
import WishlistPage from "./userPage/wishlist";
import HomeNavbar from "./components/headers/HomeNavbar";
import OtherNavbar from "./components/headers/OtherNavbar";
import Footer from "./components/footer";
import HelpPage from "./helpPage";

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

function App() {
  return (
    <>
      <OtherNavbar />

      <Switch>
        <Route exact path="/">
          <HomeNavbar />
          <HomePage />
        </Route>

        <Route path="/products">
          <ProductsPage />
        </Route>

        <Route path="/orders">
          <OrdersPage />
        </Route>

        <Route exact path="/member-page">
          <UserPage />
        </Route>

        <Route exact path="/wishlist">
          <WishlistPage />
        </Route>

        <Route path="/help">
          <HelpPage />
        </Route>
      </Switch>

      <Footer />
    </>
  );
}

export default App;

