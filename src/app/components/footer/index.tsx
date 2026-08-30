import { Box, Container } from "@mui/material";
import { Link } from "react-router-dom";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import MusicNoteIcon from "@mui/icons-material/MusicNote";

export default function Footer() {
  return (
    <footer className="footer">
      <Container className="footer-container">
        <Box className="footer-top">
          <Box className="footer-brand">
            <Link to="/" className="footer-logo-link">
              <img
                src="/icons/zayn-logo.png"
                alt="ZAYN"
                className="footer-logo"
              />
            </Link>

            <p className="footer-description">
              Discover your style.
              <br />
              Define your ZAYN.
            </p>
          </Box>

          <Box className="footer-links">
            <Box className="footer-column">
              <h4>SHOP</h4>

              <Link to="/products">
                New Collection
              </Link>

              <Link to="/products">
                Suits
              </Link>

              <Link to="/products">
                T-Shirts
              </Link>

              <Link to="/products">
                Trousers
              </Link>

              <Link to="/products">
                Accessories
              </Link>
            </Box>

            <Box className="footer-column">
              <h4>HELP</h4>

              <Link to="/help">
                Contact
              </Link>

              <Link to="/help">
                FAQ
              </Link>

              <Link to="/help">
                Shipping
              </Link>

              <Link to="/help">
                Returns
              </Link>
            </Box>

            <Box className="footer-column">
              <h4>ACCOUNT</h4>

              <Link to="/member-page">
                My Page
              </Link>

              <Link to="/orders">
                Orders
              </Link>

              <Link to="/wishlist">
                Wishlist
              </Link>
            </Box>

            <Box className="footer-column">
              <h4>STORE</h4>

              <p className="footer-location">
                ZAYN STORE
              </p>

              <p className="footer-location">
                SEOUL, South Korea
              </p>

              <p className="footer-location">
                Mon – Sat · 10:00 – 20:00
              </p>
            </Box>

            <Box className="footer-column">
              <h4>FOLLOW US</h4>

              <a href="#" className="footer-social">
                <InstagramIcon />
                <span>Instagram</span>
              </a>

              <a href="#" className="footer-social">
                <FacebookIcon />
                <span>Facebook</span>
              </a>

              <a href="#" className="footer-social">
                <MusicNoteIcon />
                <span>TikTok</span>
              </a>
            </Box>
          </Box>
        </Box>

        <Box className="footer-bottom">
          <p>© 2026 ZAYN. All rights reserved.</p>

          <Box className="footer-policy">
            <Link to="/">Privacy Policy</Link>
            <Link to="/">Terms of Service</Link>
          </Box>
        </Box>
      </Container>
    </footer>
  );
}
