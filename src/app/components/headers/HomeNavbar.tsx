import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { Box, Button, Container, Stack } from "@mui/material";

const heroImages = [
  "/img/foto.jpeg",
  "/img/foto1.jpeg",
  "/img/foto2.jpeg",
  "/img/foto3.jpeg",
  "/img/foto4.jpeg",
  "/img/foto44.jpeg",
];

export function HomeNavbar() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => {
        let next;

        do {
          next = Math.floor(Math.random() * heroImages.length);
        } while (next === prev);

        return next;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const previousImage = () => {
    setCurrentImage(
      (prev) => (prev - 1 + heroImages.length) % heroImages.length
    );
  };

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % heroImages.length);
  };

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
            <NavLink to="/products">NEW COLLECTION</NavLink>
          </Box>

          <Box className="hover-line">
            <NavLink to="/products">SUITS</NavLink>
          </Box>

          <Box className="hover-line">
            <NavLink to="/products">T-SHIRTS</NavLink>
          </Box>

          <Box className="hover-line">
            <NavLink to="/products">TROUSERS</NavLink>
          </Box>

          <Box className="hover-line">
            <NavLink to="/products">ACCESSORIES</NavLink>
          </Box>

          <Box className="search-button">
            <button aria-label="Search">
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
          </Box>

          <Box className="hover-line">
            <NavLink to="/member-page">MY PAGE</NavLink>
          </Box>

          <Box className="basket-button">
            <button aria-label="Basket">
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
          </Box>

          <Button className="login-button">SIGN IN</Button>
        </Stack>
      </Container>

      <Stack className="header-frame">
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

          <NavLink to="/products" className="signup-button">
            SHOP MEN'S COLLECTION
            <span>→</span>
          </NavLink>
        </Stack>

        <Stack className="logo-frame">
          <div
            className="logo-img"
            style={{
              backgroundImage: `url(${heroImages[currentImage]})`,
            }}
          />
        </Stack>
      </Stack>

      <Box className="hero-bottom">
        <Box className="hero-arrows">
          <button aria-label="Previous" onClick={previousImage}>
            ←
          </button>

          <button aria-label="Next" onClick={nextImage}>
            →
          </button>
        </Box>
      </Box>
    </div>
  );
}