import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Box, Stack } from "@mui/material";

const heroImages = [
  "/img/foto.jpeg",
  "/img/foto1.jpeg",
  "/img/foto2.jpeg",
  "/img/foto3.jpeg",
  "/img/foto4.jpeg",
  "/img/foto44.jpeg",
];

export default function HomeNavbar() {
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
      (prev) => (prev - 1 + heroImages.length) % heroImages.length,
    );
  };

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % heroImages.length);
  };

  return (
    <div className="home-hero">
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

          <Link to="/products" className="signup-button">
            SHOP MEN'S COLLECTION
            <span>→</span>
          </Link>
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
          <button
            aria-label="Previous"
            onClick={previousImage}
          >
            ←
          </button>

          <button
            aria-label="Next"
            onClick={nextImage}
          >
            →
          </button>
        </Box>
      </Box>
    </div>
  );
}
