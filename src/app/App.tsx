import { Route, Switch, useLocation } from "react-router-dom";
import HomePage from "./screens/homePage";
import ProductsPage from "./screens/productsPage";
import OrdersPage from "./screens/ordersPage";
import HomeNavbar from "./components/headers/HomeNavbar";
import OtherNavbar from "./components/headers/OtherNavbar";
import Footer from "./components/footer";
import HelpPage from "./helpPage";

import "../css/app.css";
import "../css/navbar.css";
import "../css/other.css";
import "../css/footer.css";
import "../css/home.css";
import "../css/category.css";
import "../css/set-collec.css";
import "../css/statistik.css";
import "../css/sale.css";
import "../css/products.css";
import "../css/chosen_p.css";

function App() {
  const location = useLocation();

  const isHome = location.pathname === "/";

  return (
    <>
      <OtherNavbar />
      {isHome && <HomeNavbar />}

      <Switch>
        <Route exact path="/">
          <HomePage />
        </Route>

        <Route path="/products">
          <ProductsPage />
        </Route>

        <Route path="/orders">
          <OrdersPage />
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
