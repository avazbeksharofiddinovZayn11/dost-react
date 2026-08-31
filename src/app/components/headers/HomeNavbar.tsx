import {
  Box,
  Button,
  Container,
  ListItemIcon,
  Menu,
  MenuItem,
  Stack,
} from "@mui/material";
import Logout from "@mui/icons-material/Logout";
import { NavLink, Link } from "react-router-dom";
import Basket from "./Basket";
import React from "react";
import { CartItem } from "../../../libs/types/search";
import { useGlobals } from "../../hooks/useGlobals";
import { serverApi } from "../../../libs/config";

interface HomeNavbarProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
  setSignupOpen: (isOpen: boolean) => void;
  setLoginOpen: (isOpen: boolean) => void;
  handleLogoutClick: (e: React.MouseEvent<HTMLElement>) => void;
  anchorEl: HTMLElement | null;
  handleCloseLogout: () => void;
  handleLogoutRequest: () => void;
}

export default function HomeNavbar(props: HomeNavbarProps) {
  const {
    cartItems,
    onAdd,
    onRemove,
    onDelete,
    onDeleteAll,
    setSignupOpen,
    setLoginOpen,
    handleLogoutClick,
    anchorEl,
    handleCloseLogout,
    handleLogoutRequest,
  } = props;

  const { authMember } = useGlobals();

  return (
    <>
      <header className="home-navbar">
        <Container className="navbar-container">
          <Stack
            className="menu"
            direction="row"
            alignItems="center"
            justifyContent="space-between"
          >
            <Box>
              <NavLink to="/">
                <img
                  className="brand-logo"
                  src="/icons/zayn-logo.png"
                  alt="ZAYN"
                />
              </NavLink>
            </Box>

            <Stack
              className="links"
              direction="row"
              alignItems="center"
            >
              <Box className="hover-line">
                <NavLink to="/" activeClassName="underline">
                  HOME
                </NavLink>
              </Box>

              <Box className="hover-line">
                <NavLink to="/products">
                  PRODUCTS
                </NavLink>
              </Box>

              {authMember && (
                <Box className="hover-line">
                  <NavLink to="/orders">
                    ORDERS
                  </NavLink>
                </Box>
              )}

              {authMember && (
                <Box className="hover-line">
                  <NavLink to="/member-page">
                    MY PAGE
                  </NavLink>
                </Box>
              )}

              <Box className="hover-line">
                <NavLink to="/wishlist">
                  WISHLIST
                </NavLink>
              </Box>

              <Box className="hover-line">
                <NavLink to="/help">
                  HELP
                </NavLink>
              </Box>

              <Basket
                cartItems={cartItems}
                onAdd={onAdd}
                onRemove={onRemove}
                onDelete={onDelete}
                onDeleteAll={onDeleteAll}
              />

              {!authMember ? (
                <Button
                  className="login-button"
                  onClick={() => setLoginOpen(true)}
                >
                  LOGIN
                </Button>
              ) : (
                <img
                  className="user-avatar"
                  src={
                    authMember.memberImage
                      ? `${serverApi}/${authMember.memberImage}`
                      : "/icons/default-user.svg"
                  }
                  aria-haspopup="true"
                  onClick={handleLogoutClick}
                />
              )}

              <Menu
                anchorEl={anchorEl}
                id="account-menu"
                open={Boolean(anchorEl)}
                onClose={handleCloseLogout}
                PaperProps={{
                  elevation: 0,
                  sx: {
                    overflow: "visible",
                    filter:
                      "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                    mt: 1.5,
                    "&:before": {
                      content: '""',
                      display: "block",
                      position: "absolute",
                      top: 0,
                      right: 14,
                      width: 10,
                      height: 10,
                      bgcolor: "background.paper",
                      transform: "translateY(-50%) rotate(45deg)",
                      zIndex: 0,
                    },
                  },
                }}
                transformOrigin={{
                  horizontal: "right",
                  vertical: "top",
                }}
                anchorOrigin={{
                  horizontal: "right",
                  vertical: "bottom",
                }}
              >
                <MenuItem onClick={handleLogoutRequest}>
                  <ListItemIcon>
                    <Logout fontSize="small" />
                  </ListItemIcon>
                  Logout
                </MenuItem>
              </Menu>
            </Stack>
          </Stack>
        </Container>
      </header>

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

              {!authMember && (
                <button
                  type="button"
                  className="signup-button"
                  onClick={() => setSignupOpen(true)}
                >
                  SIGN UP
                </button>
              )}
            </Box>
          </Stack>

          <Stack className="logo-frame">
            <div
              className="logo-img"
              style={{
                backgroundImage: "url(/img/foto.jpeg)",
              }}
            />
          </Stack>
        </Stack>

        <div className="hero-bottom">
          <Basket
            cartItems={cartItems}
            onAdd={onAdd}
            onRemove={onRemove}
            onDelete={onDelete}
            onDeleteAll={onDeleteAll}
          />
        </div>
      </div>
    </>
  );
}