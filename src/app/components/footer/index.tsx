import { NavLink } from "react-router-dom";
import { Box, Container } from "@mui/material";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import MusicNoteIcon from "@mui/icons-material/MusicNote";

export default function Footer() {
  return (
    <footer className="footer">
      <Container className="footer-container">
        <Box className="footer-top">
          <Box className="footer-brand">
            <NavLink to="/" className="footer-logo-link">
              <img
                src="/icons/zayn-logo.png"
                alt="ZAYN"
                className="footer-logo"
              />
            </NavLink>

            <p className="footer-description">
              Discover your style.
              <br />
              Define your ZAYN.
            </p>
          </Box>

          <Box className="footer-links">
            <Box className="footer-column">
              <h4>SHOP</h4>
              <NavLink to="/products">New Collection</NavLink>
              <NavLink to="/products">Suits</NavLink>
              <NavLink to="/products">T-Shirts</NavLink>
              <NavLink to="/products">Trousers</NavLink>
              <NavLink to="/products">Accessories</NavLink>
            </Box>

            <Box className="footer-column">
              <h4>HELP</h4>
              <NavLink to="/help">Contact</NavLink>
              <NavLink to="/help">FAQ</NavLink>
              <NavLink to="/help">Shipping</NavLink>
              <NavLink to="/help">Returns</NavLink>
            </Box>

            <Box className="footer-column">
              <h4>ACCOUNT</h4>
              <NavLink to="/member-page">My Page</NavLink>
              <NavLink to="/orders">Orders</NavLink>
              <NavLink to="/products">Wishlist</NavLink>
            </Box>

            <Box className="footer-column">
              <h4>FOLLOW US</h4>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
              >
                <InstagramIcon />
                Instagram
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
              >
                <FacebookIcon />
                Facebook
              </a>

              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
              >
                <MusicNoteIcon />
                TikTok
              </a>
            </Box>
          </Box>
        </Box>

        <Box className="footer-bottom">
          <p>© 2026 ZAYN. All rights reserved.</p>

          <Box className="footer-policy">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </Box>
        </Box>
      </Container>
    </footer>
  );
}
