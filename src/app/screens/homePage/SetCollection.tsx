import { Box, Container, Stack } from "@mui/material";
import { NavLink, useHistory } from "react-router-dom";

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
  const history = useHistory();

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

          <NavLink
            to="/products"
            className="set-view-all"
          >
            VIEW ALL
            <span>→</span>
          </NavLink>
        </Stack>

        <Box className="set-grid">
          {sets.map((set) => (
            <Box
              key={set.id}
              className="set-card"
              onClick={() =>
                history.push(`/products/${set.id}`)
              }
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
            </Box>
          ))}
        </Box>
      </Container>
    </section>
  );
}
