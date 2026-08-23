import { NavLink } from "react-router-dom";
import { Box, Button, Container, Stack } from "@mui/material";

export function HomeNavbar() {
  const authMember = null;

  return (
    <div className="home-navbar">
      <Container className="navbar-container">
        <Box>
          <NavLink to="/">
            <img
              className="brand-logo"
              src="/icons/zayn-logo.png"
              alt="ZAYN"
            />
          </NavLink>
        </Box>

        <Stack direction="row" className="navbar-menu">
          <Box className="hover-line">
            <NavLink to="/">Home</NavLink>
          </Box>

          <Box className="hover-line">
            <NavLink to="/products">Products</NavLink>
          </Box>

          {authMember && (
            <Box className="hover-line">
              <NavLink to="/orders">Orders</NavLink>
            </Box>
          )}

          {authMember && (
            <Box className="hover-line">
              <NavLink to="/member-page">My Page</NavLink>
            </Box>
          )}

          <Box className="hover-line">
            <NavLink to="/help">Help</NavLink>
          </Box>

          {!authMember ? (
            <Button className="login-button">Login</Button>
          ) : (
            <img
              className="user-avatar"
              src="/icons/user-avatar.svg"
              alt="User"
            />
          )}
        </Stack>
      </Container>
    </div>
  );
}
