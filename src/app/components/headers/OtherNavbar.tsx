import { Link } from "react-router-dom";
import { Container, Stack } from "@mui/material";
import Basket from "./Basket";

export default function OtherNavbar() {
  return (
    <header className="other-navbar">
      <Container className="other-navbar-container">
        <Link to="/" className="other-navbar-logo-link">
          <img
            className="other-navbar-logo"
            src="/icons/zayn-logo.png"
            alt="ZAYN"
          />
        </Link>

        <Stack
          direction="row"
          className="other-navbar-menu"
        >
          <Stack
            direction="row"
            className="other-navbar-links"
          >
            <Link to="/">HOME</Link>

            <Link to="/products">
              PRODUCTS
            </Link>

            <Link to="/orders">
              ORDERS
            </Link>

            <Link to="/wishlist">
              WISHLIST
            </Link>

            <Link to="/help">
              HELP
            </Link>
          </Stack>

          <Stack
            direction="row"
            className="other-navbar-actions"
          >
            <Link to="/member-page">
              MY PAGE
            </Link>

            <Basket />

            <button
              type="button"
              className="other-login"
            >
              LOGIN
            </button>
          </Stack>
        </Stack>
      </Container>
    </header>
  );
}
