import { Box, Container } from "@mui/material";

const saleProducts = [
  {
    id: 8,
    name: "Classic Jacket",
    category: "JACKETS",
    oldPrice: 130,
    price: 91,
    discount: "30% OFF",
    image: "/img/jacket.jpeg",
  },
  {
    id: 9,
    name: "Polo Shirt",
    category: "T-SHIRTS",
    oldPrice: 80,
    price: 60,
    discount: "25% OFF",
    image: "/img/t-shirt.jpeg",
  },
  {
    id: 10,
    name: "Tailored Trousers",
    category: "TROUSERS",
    oldPrice: 85,
    price: 51,
    discount: "40% OFF",
    image: "/img/shim.jpeg",
  },
  {
    id: 11,
    name: "Classic Sneakers",
    category: "SNEAKERS",
    oldPrice: 120,
    price: 96,
    discount: "20% OFF",
    image: "/img/nike.jpeg",
  },
  {
    id: 12,
    name: "Street Hoodie",
    category: "HOODIES",
    oldPrice: 95,
    price: 70,
    discount: "25% OFF",
    image: "/img/hoodiee.jpeg",
  },
  {
    id: 13,
    name: "Modern Jeans",
    category: "JEANS",
    oldPrice: 75,
    price: 55,
    discount: "27% OFF",
    image: "/img/jeans.jpeg",
  },
  {
    id: 14,
    name: "Smart Set",
    category: "SETS",
    oldPrice: 150,
    price: 105,
    discount: "30% OFF",
    image: "/img/smart-set.jpeg",
  },
  {
    id: 15,
    name: "Street Set",
    category: "SETS",
    oldPrice: 140,
    price: 98,
    discount: "30% OFF",
    image: "/img/street-set.jpeg",
  },
  {
    id: 16,
    name: "Casual Set",
    category: "SETS",
    oldPrice: 125,
    price: 88,
    discount: "30% OFF",
    image: "/img/casual-set.jpeg",
  },
  {
    id: 17,
    name: "Sweatpants Set",
    category: "SETS",
    oldPrice: 110,
    price: 77,
    discount: "30% OFF",
    image: "/img/sweatpants-set.jpeg",
  },
  {
    id: 18,
    name: "Linen Shirt",
    category: "SHIRTS",
    oldPrice: 80,
    price: 56,
    discount: "30% OFF",
    image: "/img/linen.jpeg",
  },
  {
    id: 19,
    name: "Slim Fit Trousers",
    category: "TROUSERS",
    oldPrice: 90,
    price: 63,
    discount: "30% OFF",
    image: "/img/slim-trousers.jpeg",
  },
];

export default function SaleProduct() {
  return (
    <div className='sale-frame'>
      <Container className='sale-container'>
        <Box className='sale-header'>
          <Box className='sale-heading'>
            <span className='sale-label'>ZAYN COLLECTION</span>

            <h2 className='sale-title'>SALE</h2>

            <p className='sale-description'>
              Discover selected styles at exclusive prices.
            </p>
          </Box>
        </Box>

        <Box className='sale-slider'>
          <Box className='sale-track'>
            {saleProducts.map((product) => (
              <Box key={product.id} className='sale-card'>
                <Box className='sale-image'>
                  <img src={product.image} alt={product.name} />

                  <Box className='sale-badge'>{product.discount}</Box>
                </Box>

                <Box className='sale-info'>
                  <span className='sale-category'>{product.category}</span>

                  <h3 className='sale-name'>{product.name}</h3>

                  <Box className='sale-price'>
                    <span>${product.oldPrice}</span>

                    <strong>${product.price}</strong>
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>

        <Box className='sale-view-all-wrapper'>
          <button type='button' className='sale-view-all'>
            <span>VIEW ALL</span>
            <strong>→</strong>
          </button>
        </Box>
      </Container>
    </div>
  );
}
