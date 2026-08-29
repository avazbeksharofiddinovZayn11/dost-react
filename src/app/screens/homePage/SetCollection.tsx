import { Box, Container, Stack } from "@mui/material";
import { NavLink, Link } from "react-router-dom";

const sets = [
  {
    id: 13,
    title: "CASUAL SET",
    subtitle: "Relaxed everyday look",
    image: "/img/set1.jpeg",
  },
  {
    id: 14,
    title: "SMART SET",
    subtitle: "Clean and confident style",
    image: "/img/set2.jpeg",
  },
  {
    id: 15,
    title: "STREET SET",
    subtitle: "Modern streetwear",
    image: "/img/set3.jpeg",
  },
  {
    id: 16,
    title: "SWEATPANTS SET",
    subtitle: "Comfortable everyday streetwear",
    image: "/img/set11.jpeg",
  },
];

export default function SetCollection() {
  return (
    <section className="set-collection">
      <Container>
        <Stack className="set-header">
          <Box>
            <Box className="set-label">
              ZAYN COLLECTION
            </Box>

            <Box className="set-title">
              SET COLLECTION
            </Box>
          </Box>
        </Stack>

        <Box className="set-grid">
          {sets.map((set) => (
            <Link
              key={set.id}
              to={`/products`}
              className="set-card"
            >
              <Box
                className="set-image"
                sx={{
                  backgroundImage: `url(${set.image})`,
                }}
              />

              <Box className="set-overlay">
                <Box className="set-name">
                  {set.title}
                </Box>

                <Box className="set-subtitle">
                  {set.subtitle}
                </Box>

                <Box className="set-shop">
                  SHOP SET
                  <span>→</span>
                </Box>
              </Box>
            </Link>
          ))}
        </Box>

        <Box className="set-view-all-wrapper">
          <NavLink
            to="/products?category=sets"
            className="set-view-all"
          >
            VIEW ALL
            <span>→</span>
          </NavLink>
        </Box>
      </Container>
    </section>
  );
}
