import { Route, Switch, useLocation } from "react-router-dom";
import  HomePage  from "./screens/homePage";
import { ProductsPage } from "./screens/productsPage";
import { OrdersPage } from "./screens/ordersPage";
import { UserPage } from "./userPage";
import { HomeNavbar } from "./components/headers/HomeNavbar";
import { OtherNavbar } from "./components/headers/OtherNavbar";
import { Footer } from "./components/footer";
import { HelpPage } from "./helpPage";
import "../css/app.css";
import "../css/navbar.css";
import "../css/footer.css";
import "../css/home.css";
import "../css/category.css";
import "../css/set-collec.css";
import "../css/statistik.css";
import "../css/sale.css";



function App() {
  const location = useLocation();
  console.log(location.pathname);
  return (
    <>
      {location.pathname === "/" ? <HomeNavbar /> : <OtherNavbar />}
      <Switch>
        <Route path='/products'>
          <ProductsPage />
        </Route>
        <Route path='/orders'>
          <OrdersPage />
        </Route>
        <Route path='/member-page'>
          <UserPage />
        </Route>
        <Route path='/help'>
          <HelpPage />
        </Route>
        <Route path='/'>
          <HomePage />
        </Route>
      </Switch>
      <Footer />
    </>
  );
}

export default App;
