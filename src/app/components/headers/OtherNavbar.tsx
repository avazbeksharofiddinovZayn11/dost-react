import { Link, useLocation } from "react-router-dom";
import { Box, Button, Container, Stack } from "@mui/material";

export default function OtherNavbar() {
  const location = useLocation();
  const isProductsPage = location.pathname.startsWith("/products");

  return (
    <header className="other-navbar">
      <Container className="other-navbar-container">
        <Link to="/">
          <img
            className="other-navbar-logo"
            src="/icons/zayn-logo.png"
            alt="ZAYN"
          />
        </Link>

        <Stack direction="row" className="other-navbar-menu">
          <Stack direction="row" className="other-navbar-links">
            <Link to="/">HOME</Link>
            <Link to="/products">PRODUCTS</Link>
            <Link to="/orders">ORDERS</Link>
            <Link to="/about">HELP</Link>
          </Stack>

          <Stack direction="row" className="other-navbar-actions">
            {!isProductsPage && (
              <button className="other-search" aria-label="Search">
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <circle cx="11" cy="11" r="7.5" />
                  <path d="M16.5 16.5L21 21" />
                </svg>
              </button>
            )}

            <Link to="/member-page">MY PAGE</Link>

            <button className="other-navbar-basket" aria-label="Basket">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M6 8h12l1 13H5L6 8Z" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" />
              </svg>

              <span>0</span>
            </button>

            <Button className="other-login">
              SIGN IN
            </Button>
          </Stack>
        </Stack>
      </Container>
    </header>
  );
}