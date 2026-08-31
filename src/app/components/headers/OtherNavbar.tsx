import React from "react";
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
import { NavLink } from "react-router-dom";
import Basket from "./Basket";
import { CartItem } from "../../../libs/types/search";
import { useGlobals } from "../../hooks/useGlobals";
import { serverApi } from "../../../libs/config";

interface OtherNavbarProps {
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

export default function OtherNavbar({
  cartItems,
  onAdd,
  onRemove,
  onDelete,
  onDeleteAll,
  setLoginOpen,
  handleLogoutClick,
  anchorEl,
  handleCloseLogout,
  handleLogoutRequest,
}: OtherNavbarProps) {
  const { authMember } = useGlobals();

  return (
    <header className="other-navbar">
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
              <NavLink exact to="/">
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
                alt="User"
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
  );
}