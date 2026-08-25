import React from "react";
import { Box, Button, Stack } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import Menu from "@mui/material/Menu";
import CancelIcon from "@mui/icons-material/Cancel";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

export default function Basket() {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box className="hover-line">
      <IconButton
        aria-label="cart"
        id="basic-button"
        aria-controls={open ? "basic-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
      >
        <Badge badgeContent={3} color="secondary">
          <img
            src="/icons/shopping-cart.svg"
            alt="Shopping cart"
            width="20"
            height="20"
          />
        </Badge>
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        id="basic-menu"
        open={open}
        onClose={handleClose}
        MenuListProps={{
          "aria-labelledby": "basic-button",
        }}
        sx={{
          "& .MuiPaper-root": {
            overflow: "visible",
            boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.15)",
            borderRadius: "12px",
            marginTop: "8px",
          },
        }}
        transformOrigin={{
          horizontal: "right",
          vertical: "top",
        }}
        anchorOrigin={{
          horizontal: "right",
          vertical: "bottom",
        }}
      >
        <Stack className="basket-frame">
          <Box className="all-check-box">
            <span>Shopping Cart</span>
          </Box>

          <Box className="orders-main-wrapper">
            <Box className="orders-wrapper">
              <Box className="basket-info-box">
                <button
                  className="cancel-btn"
                  onClick={handleClose}
                  aria-label="Remove product"
                >
                  <CancelIcon />
                </button>

 

                <Box className="basket-product-info">
                  <span className="product-name">Classic Jacket</span>
                  <p className="product-price">$10 × 1</p>
                </Box>

                <Box className="quantity-box">
                  <button className="remove">−</button>
                  <span>1</span>
                  <button className="add">+</button>
                </Box>
              </Box>
            </Box>
          </Box>

          <Box className="basket-order">
            <span className="price">Total: $10</span>

            <Button
              startIcon={<ShoppingCartIcon />}
              variant="contained"
              onClick={handleClose}
            >
              Order
            </Button>
          </Box>
        </Stack>
      </Menu>
    </Box>
  );
}