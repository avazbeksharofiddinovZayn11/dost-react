import React, { useState } from "react";
import { Route, Switch, useLocation } from "react-router-dom";

import HomePage from "./screens/homePage";
import ProductsPage from "./screens/productsPage";
import OrdersPage from "./screens/ordersPage";
import UserPage from "./userPage";
import WishlistPage from "./userPage/wishlist";

import HomeNavbar from "./components/headers/HomeNavbar";
import OtherNavbar from "./components/headers/OtherNavbar";
import Footer from "./components/footer";
import HelpPage from "./screens/helpPage";
import AuthenticationModal from "./components/auth";

import useBasket from "./hooks/useBasket";
import { T } from "../libs/types/common";
import { Messages } from "../libs/config";
import { sweetErrorHandling, sweetTopSuccessAlert } from "../libs/sweetAlert";
import MemberService from "./services/MemberService";
import { useGlobals } from "./hooks/useGlobals";

import "../css/app.css";
import "../css/navbar.css";
import "../css/footer.css";
import "../css/other.css";
import "../css/help.css";
import "../css/order.css";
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
  const location = useLocation();

  const { setAuthMember } = useGlobals();

  const { cartItems, onAdd, onRemove, onDelete, onDeleteAll } = useBasket();

  const [signupOpen, setSignupOpen] = useState<boolean>(false);
  const [loginOpen, setLoginOpen] = useState<boolean>(false);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const handleSignupOpen = () => {
    setLoginOpen(false);
    setSignupOpen(true);
  };

  const handleSignupClose = () => {
    setSignupOpen(false);
  };

  const handleLoginOpen = () => {
    setSignupOpen(false);
    setLoginOpen(true);
  };

  const handleLoginClose = () => {
    setLoginOpen(false);
  };

  const handleLogoutClick = (e: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget);
  };

  const handleCloseLogout = () => {
    setAnchorEl(null);
  };

  const handleLogoutRequest = async () => {
    try {
      const member = new MemberService();

      await member.logout();

      await sweetTopSuccessAlert("SUCCESS", 700);

      setAuthMember(null);
      setAnchorEl(null);
    } catch (err) {
      console.log("Error, logout:", err);
      sweetErrorHandling(Messages.error1);
    }
  };

  return (
    <>
      {location.pathname === "/" ? (
        <HomeNavbar
          cartItems={cartItems}
          onAdd={onAdd}
          onRemove={onRemove}
          onDelete={onDelete}
          onDeleteAll={onDeleteAll}
          setSignupOpen={setSignupOpen}
          setLoginOpen={setLoginOpen}
          anchorEl={anchorEl}
          handleLogoutClick={handleLogoutClick}
          handleCloseLogout={handleCloseLogout}
          handleLogoutRequest={handleLogoutRequest}
        />
      ) : (
        <OtherNavbar
          cartItems={cartItems}
          onAdd={onAdd}
          onRemove={onRemove}
          onDelete={onDelete}
          onDeleteAll={onDeleteAll}
          setSignupOpen={setSignupOpen}
          setLoginOpen={setLoginOpen}
          handleLogoutClick={handleLogoutClick}
          anchorEl={anchorEl}
          handleCloseLogout={handleCloseLogout}
          handleLogoutRequest={handleLogoutRequest}
        />
      )}

      <Switch>
        <Route exact path='/products'>
          <ProductsPage onAdd={onAdd} />
        </Route>

        <Route exact path='/orders'>
          <OrdersPage />
        </Route>

        <Route exact path='/member-page'>
          <UserPage />
        </Route>

        <Route exact path='/wishlist'>
          <WishlistPage />
        </Route>

        <Route exact path='/help'>
          <HelpPage />
        </Route>

        <Route exact path='/'>
          <HomePage />
        </Route>
      </Switch>

      <Footer />

      <AuthenticationModal
        signupOpen={signupOpen}
        loginOpen={loginOpen}
        handleSignupClose={handleSignupClose}
        handleLoginClose={handleLoginClose}
      />
    </>
  );
}

export default App;
