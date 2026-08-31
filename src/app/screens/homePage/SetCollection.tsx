import { Box, Container, Stack } from "@mui/material";
import { Link, useHistory } from "react-router-dom";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";

import { retrievesetCollection } from "./selector";
import { Product } from "../../../libs/types/product";
import { serverApi } from "../../../libs/config";

const setCollectionRetriever = createSelector(
  retrievesetCollection,
  (setCollection) => ({
    setCollection,
  })
);

export default function SetCollection() {
  const { setCollection } = useSelector(
    setCollectionRetriever
  );

  const history = useHistory();

  const viewAll = () => {
    history.push("/products?category=SET");
  };

  return (
    <section className="set-collection">
      <Container>
        <Stack className="set-collection-main">
          <Box className="set-collection-header">
            <Box>
              <Box className="set-collection-label">
                ZAYN COLLECTION
              </Box>

              <Box className="set-collection-title">
                SET COLLECTION
              </Box>
            </Box>
          </Box>

          <Box className="set-collection-grid">
            {setCollection.length !== 0 ? (
              setCollection.map((product: Product) => {
                const imagePath =
                  product.productImages &&
                  product.productImages.length > 0
                    ? `${serverApi}/${product.productImages[0]}`
                    : "";

                return (
                  <Link
                    to={`/product/${product._id}`}
                    className="set-collection-card"
                    key={product._id}
                  >
                    <Box className="set-collection-image">
                      <img
                        src={imagePath}
                        alt={product.productName}
                      />
                    </Box>

                    <Box className="set-collection-overlay">
                      <Box className="set-collection-name">
                        {product.productName}
                      </Box>

                      <Box className="set-collection-link">
                        SHOP NOW
                        <span>→</span>
                      </Box>
                    </Box>
                  </Link>
                );
              })
            ) : (
              <Box className="no-data">
                Set collection is not available!
              </Box>
            )}
          </Box>

          <Box className="set-collection-view-all-wrapper">
            <button
              type="button"
              className="set-collection-view-all"
              onClick={viewAll}
            >
              <span>VIEW ALL</span>
              <strong>→</strong>
            </button>
          </Box>
        </Stack>
      </Container>
    </section>
  );
}