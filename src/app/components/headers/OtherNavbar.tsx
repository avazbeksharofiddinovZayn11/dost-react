import { Container, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import Basket from "./Basket";
import { CartItem } from "../../../libs/types/search";

interface OtherNavbarProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
}

export default function OtherNavbar({
  cartItems,
  onAdd,
  onRemove,
  onDelete,
  onDeleteAll,
}: OtherNavbarProps) {
  return (
    <header className="other-navbar">
      <Container className="other-navbar-container">
        <Link
          to="/"
          className="other-navbar-logo-link"
        >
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
            <Link to="/">
              HOME
            </Link>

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

            <Basket
              cartItems={cartItems}
              onAdd={onAdd}
              onRemove={onRemove}
              onDelete={onDelete}
              onDeleteAll={onDeleteAll}
            />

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
