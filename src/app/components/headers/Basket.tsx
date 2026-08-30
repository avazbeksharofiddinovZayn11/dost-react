import { useState } from "react";
import {
  Badge,
  Box,
  IconButton,
  Menu,
  Stack,
} from "@mui/material";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import CloseIcon from "@mui/icons-material/Close";

const basketProducts = [
  {
    id: 1,
    category: "JACKETS",
    name: "Classic Jacket",
    price: 120,
    quantity: 1,
    image: "/img/jacket.jpeg",
  },
  {
    id: 2,
    category: "JEANS",
    name: "Modern Jeans",
    price: 75,
    quantity: 1,
    image: "/img/jeans.jpeg",
  },
  {
    id: 3,
    category: "HOODIES",
    name: "Street Essentials Hoodie",
    price: 65,
    quantity: 1,
    image: "/img/hoodiee.jpeg",
  },
];

export default function Basket() {
  const [anchorEl, setAnchorEl] =
    useState<null | HTMLElement>(null);

  const open = Boolean(anchorEl);

  const handleOpen = (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const subtotal = basketProducts.reduce(
    (total, product) =>
      total + product.price * product.quantity,
    0,
  );

  const itemCount = basketProducts.reduce(
    (total, product) =>
      total + product.quantity,
    0,
  );

  return (
    <Box className="basket">
      <IconButton
        className="basket-trigger"
        onClick={handleOpen}
        aria-label="Shopping bag"
      >
        <Badge
          badgeContent={itemCount}
          className="basket-badge"
        >
          <ShoppingBagOutlinedIcon />
        </Badge>
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        className="basket-menu"
        MenuListProps={{
          disablePadding: true,
        }}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <Box className="basket-panel">
          <Box className="basket-header">
            <Box>
              <span>YOUR BAG</span>
              <h2>SHOPPING BAG</h2>
            </Box>

            <button
              type="button"
              className="basket-close"
              onClick={handleClose}
            >
              <CloseIcon />
            </button>
          </Box>

          <Box className="basket-line" />

          <Box className="basket-products">
            {basketProducts.map((product) => (
              <Box
                className="basket-product"
                key={product.id}
              >
                <Box className="basket-product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                  />
                </Box>

                <Box className="basket-product-info">
                  <span className="basket-category">
                    {product.category}
                  </span>

                  <h3>{product.name}</h3>

                  <span className="basket-product-price">
                    ${product.price}.00
                  </span>
                </Box>

                <Box className="basket-product-actions">
                  <Box className="basket-quantity">
                    <button type="button">
                      −
                    </button>

                    <span>{product.quantity}</span>

                    <button type="button">
                      +
                    </button>
                  </Box>

                  <strong>
                    $
                    {product.price *
                      product.quantity}
                    .00
                  </strong>
                </Box>

                <button
                  type="button"
                  className="basket-remove"
                >
                  <CloseIcon />
                </button>
              </Box>
            ))}
          </Box>

          <Box className="basket-summary">
            <Box className="basket-subtotal">
              <Box>
                <span>SUBTOTAL</span>

                <p>
                  Taxes and shipping calculated at
                  checkout
                </p>
              </Box>

              <strong>
                ${subtotal}.00
              </strong>
            </Box>

            <Stack
              direction="row"
              className="basket-buttons"
            >
              <button
                type="button"
                className="basket-view-button"
              >
                VIEW BAG
              </button>

              <button
                type="button"
                className="basket-checkout-button"
              >
                CHECKOUT
                <span>→</span>
              </button>
            </Stack>
          </Box>

          <Box className="basket-shipping">
            <ShoppingBagOutlinedIcon />

            <span>
              FREE SHIPPING ON ORDERS OVER{" "}
              <strong>$200</strong>
            </span>
          </Box>
        </Box>
      </Menu>
    </Box>
  );
}