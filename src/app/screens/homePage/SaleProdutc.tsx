import { Box, Container } from "@mui/material";
import { Link, useHistory } from "react-router-dom";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";

import { retrievesaleProduct } from "./selector";
import { Product } from "../../../libs/types/product";
import { serverApi } from "../../../libs/config";

const saleProductRetriever = createSelector(
  retrievesaleProduct,
  (saleProduct) => ({
    saleProduct,
  })
);

export default function SaleProdutc() {
  const { saleProduct } = useSelector(
    saleProductRetriever
  );

  const history = useHistory();

  const viewAll = () => {
    history.push("/products?sale=true");
  };

  return (
    <div className="sale-frame">
      <Container className="sale-container">
        <Box className="sale-header">
          <Box className="sale-heading">
            <Box className="sale-label">
              ZAYN COLLECTION
            </Box>

            <Box className="sale-title">
              SALE
            </Box>
          </Box>
        </Box>

        <Box className="sale-slider">
          <Box className="sale-track">
            {saleProduct.length !== 0 ? (
              saleProduct.map((product: Product) => {
                const imagePath =
                  product.productImages &&
                  product.productImages.length > 0
                    ? `${serverApi}/${product.productImages[0]}`
                    : "";

                return (
                  <Link
                    to={`/product/${product._id}`}
                    className="sale-card"
                    key={product._id}
                  >
                    <Box className="sale-image">
                      <img
                        src={imagePath}
                        alt={product.productName}
                      />
                    </Box>

                    <Box className="sale-info">
                      <Box className="sale-category">
                        {product.productCollection}
                      </Box>

                      <Box className="sale-name">
                        {product.productName}
                      </Box>

                      <Box className="sale-price">
                        ${product.productPrice}
                      </Box>

                      {product.productOldPrice && (
                        <Box className="sale-old-price">
                          ${product.productOldPrice}
                        </Box>
                      )}

                      {product.productDiscount && (
                        <Box className="sale-discount">
                          -{product.productDiscount}%
                        </Box>
                      )}
                    </Box>
                  </Link>
                );
              })
            ) : (
              <Box className="no-data">
                Sale products are not available!
              </Box>
            )}
          </Box>
        </Box>

        <Box className="sale-view-all-wrapper">
          <button
            type="button"
            className="sale-view-all"
            onClick={viewAll}
          >
            <span>VIEW ALL</span>
            <strong>→</strong>
          </button>
        </Box>
      </Container>
    </div>
  );
}