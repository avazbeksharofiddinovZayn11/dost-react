import { Box, Stack } from "@mui/material";
import { Link } from "react-router-dom";

export default function HomeNavbar() {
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
              className="signup-button" to={""}            >
              SIGN UP
            </Link>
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
    </div>
  );
}