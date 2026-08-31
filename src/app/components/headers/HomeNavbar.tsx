import { Box, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import Basket from "./Basket";
import { CartItem } from "../../../libs/types/search";

interface HomeNavbarProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
}

export default function HomeNavbar({
  cartItems,
  onAdd,
  onRemove,
  onDelete,
  onDeleteAll,
}: HomeNavbarProps) {
  return (
    <div className="home-hero">
      <Stack
        className="header-frame"
        direction="row"
      >
        <Stack className="detail">
          <Box className="hero-tag">
            <span />
            MEN'S · STREET · EVERYDAY
          </Box>

          <Box className="head-main-text">
            Modern
            <br />
            Men's
            <br />
            Style
          </Box>

          <Box className="wel-txt">
            Clean cuts, confident fits, and everyday essentials
            <br />
            — designed for the modern man.
          </Box>

          <Box className="service-txt">
            120+ MEN'S STYLES
          </Box>

          <Box className="hero-buttons">
            <Link
              to="/products"
              className="shop-button"
            >
              SHOP MEN'S COLLECTION
              <span>→</span>
            </Link>

            <Link
              to="/signup"
              className="signup-button"
            >
              SIGN UP
            </Link>
          </Box>
        </Stack>

        <Stack className="logo-frame">
          <div
            className="logo-img"
            style={{
              backgroundImage:
                "url(/img/foto.jpeg)",
            }}
          />
        </Stack>
      </Stack>

      <div className="home-navbar-basket">
        <Basket
          cartItems={cartItems}
          onAdd={onAdd}
          onRemove={onRemove}
          onDelete={onDelete}
          onDeleteAll={onDeleteAll}
        />
      </div>
    </div>
  );
}